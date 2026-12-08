package com.nutriguide.app

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.result.ActivityResultLauncher
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.ActiveCaloriesBurnedRecord
import androidx.health.connect.client.records.BasalMetabolicRateRecord
import androidx.health.connect.client.records.BodyFatRecord
import androidx.health.connect.client.records.BodyWaterMassRecord
import androidx.health.connect.client.records.BoneMassRecord
import androidx.health.connect.client.records.DistanceRecord
import androidx.health.connect.client.records.ExerciseSessionRecord
import androidx.health.connect.client.records.LeanBodyMassRecord
import androidx.health.connect.client.records.SleepSessionRecord
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.records.WeightRecord
import androidx.health.connect.client.records.metadata.DataOrigin
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import java.time.Duration
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.temporal.ChronoUnit

@CapacitorPlugin(name = "HealthConnect")
class HealthConnectPlugin : Plugin() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var pendingPermCall: PluginCall? = null
    private var pendingCamCall: PluginCall? = null
    private lateinit var permissionLauncher: ActivityResultLauncher<Set<String>>
    private lateinit var cameraPermissionLauncher: ActivityResultLauncher<String>

    companion object {
        private const val SAMSUNG_HEALTH_PKG = "com.sec.android.app.shealth"
    }

    private val requiredPermissions = setOf(
        HealthPermission.getReadPermission(WeightRecord::class),
        HealthPermission.getReadPermission(BodyFatRecord::class),
        HealthPermission.getReadPermission(LeanBodyMassRecord::class),
        HealthPermission.getReadPermission(BoneMassRecord::class),
        HealthPermission.getReadPermission(BodyWaterMassRecord::class),
        HealthPermission.getReadPermission(BasalMetabolicRateRecord::class),
        HealthPermission.getReadPermission(ActiveCaloriesBurnedRecord::class),
        HealthPermission.getReadPermission(ExerciseSessionRecord::class),
        HealthPermission.getReadPermission(DistanceRecord::class),
        HealthPermission.getReadPermission(SleepSessionRecord::class),
        HealthPermission.getReadPermission(StepsRecord::class)
    )

    override fun load() {
        super.load()
        val contract = PermissionController.createRequestPermissionResultContract()
        permissionLauncher = activity.registerForActivityResult(contract) { granted ->
            val call = pendingPermCall
            pendingPermCall = null
            if (call != null) {
                val res = JSObject()
                res.put("granted", granted.isNotEmpty())
                res.put("allGranted", granted.containsAll(requiredPermissions))
                res.put("grantedCount", granted.size)
                call.resolve(res)
            }
        }
        cameraPermissionLauncher = activity.registerForActivityResult(
            ActivityResultContracts.RequestPermission()
        ) { isGranted ->
            val call = pendingCamCall
            pendingCamCall = null
            if (call != null) {
                val res = JSObject()
                res.put("granted", isGranted)
                call.resolve(res)
            }
        }
    }

    @PluginMethod
    fun requestCameraPermission(call: PluginCall) {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
            val res = JSObject()
            res.put("granted", true)
            call.resolve(res)
            return
        }
        pendingCamCall = call
        activity.runOnUiThread {
            cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    @PluginMethod
    fun isAvailable(call: PluginCall) {
        val status = HealthConnectClient.getSdkStatus(context)
        val res = JSObject()
        res.put("available", status == HealthConnectClient.SDK_AVAILABLE)
        res.put(
            "reason",
            when (status) {
                HealthConnectClient.SDK_AVAILABLE -> "Health Connect disponível"
                HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> "Instale ou atualize o Health Connect na Play Store"
                else -> "Health Connect não suportado neste aparelho"
            }
        )
        call.resolve(res)
    }

    @PluginMethod
    override fun requestPermissions(call: PluginCall) {
        if (HealthConnectClient.getSdkStatus(context) != HealthConnectClient.SDK_AVAILABLE) {
            call.reject("Health Connect indisponível.")
            return
        }
        val client = HealthConnectClient.getOrCreate(context)
        scope.launch {
            try {
                val alreadyGranted = client.permissionController.getGrantedPermissions()
                if (alreadyGranted.containsAll(requiredPermissions)) {
                    val res = JSObject()
                    res.put("granted", true)
                    res.put("allGranted", true)
                    res.put("grantedCount", alreadyGranted.size)
                    call.resolve(res)
                } else {
                    pendingPermCall = call
                    activity.runOnUiThread {
                        permissionLauncher.launch(requiredPermissions)
                    }
                }
            } catch (e: Exception) {
                call.reject("Falha ao checar permissões: ${e.message}")
            }
        }
    }

    private fun friendlySourceName(pkg: String): String {
        return when {
            pkg.contains("fitdays", ignoreCase = true) || pkg.contains("icomon", ignoreCase = true) || pkg.contains("qingniu", ignoreCase = true) -> "Fitdays"
            pkg == SAMSUNG_HEALTH_PKG -> "Samsung Health"
            pkg.contains("hevy", ignoreCase = true) -> "Hevy"
            pkg.contains("google.android.apps.fitness") -> "Google Fit"
            pkg.contains("strava", ignoreCase = true) -> "Strava"
            else -> "Health Connect"
        }
    }

    @PluginMethod
    fun syncData(call: PluginCall) {
        if (HealthConnectClient.getSdkStatus(context) != HealthConnectClient.SDK_AVAILABLE) {
            call.reject("Health Connect indisponível.")
            return
        }
        val daysBack = call.getInt("daysBack", 14) ?: 14
        val client = HealthConnectClient.getOrCreate(context)

        scope.launch {
            try {
                val now = Instant.now()
                val startWorkouts = now.minus(daysBack.toLong(), ChronoUnit.DAYS)
                val startBody = now.minus(60L, ChronoUnit.DAYS)
                val startToday = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant()
                val samsungOrigin = setOf(DataOrigin(SAMSUNG_HEALTH_PKG))

                val result = JSObject()

                // 1. Peso (Fitdays / Balança Bioimpedância)
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(WeightRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestWeightKg", latest.weight.inKilograms)
                        result.put("latestWeightTime", latest.time.toString())
                        result.put("bodySource", friendlySourceName(latest.metadata.dataOrigin.packageName))
                    }
                } catch (_: Exception) {}

                // 2. Gordura Corporal %
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(BodyFatRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestBodyFatPct", latest.percentage.value)
                    }
                } catch (_: Exception) {}

                // 3. Massa Magra
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(LeanBodyMassRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestLeanMassKg", latest.mass.inKilograms)
                    }
                } catch (_: Exception) {}

                // 4. Massa Óssea
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(BoneMassRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestBoneMassKg", latest.mass.inKilograms)
                    }
                } catch (_: Exception) {}

                // 5. Água Corporal (Massa)
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(BodyWaterMassRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestWaterMassKg", latest.mass.inKilograms)
                    }
                } catch (_: Exception) {}

                // 6. TMB (Basal Metabolic Rate)
                try {
                    val resp = client.readRecords(
                        ReadRecordsRequest(BasalMetabolicRateRecord::class, timeRangeFilter = TimeRangeFilter.between(startBody, now))
                    )
                    val latest = resp.records.maxByOrNull { it.time }
                    if (latest != null) {
                        result.put("latestBmrKcal", latest.basalMetabolicRate.inKilocaloriesPerDay)
                    }
                } catch (_: Exception) {}

                // 7. Passos hoje (sem contagem dupla)
                try {
                    val samsungStepsAgg = client.aggregate(
                        AggregateRequest(
                            metrics = setOf(StepsRecord.COUNT_TOTAL),
                            timeRangeFilter = TimeRangeFilter.between(startToday, now),
                            dataOriginFilter = samsungOrigin
                        )
                    )
                    val samsungSteps = samsungStepsAgg[StepsRecord.COUNT_TOTAL] ?: 0L
                    if (samsungSteps > 0L) {
                        result.put("todaySteps", samsungSteps)
                        result.put("stepsSource", "Samsung Health")
                    } else {
                        val allStepsAgg = client.aggregate(
                            AggregateRequest(
                                metrics = setOf(StepsRecord.COUNT_TOTAL),
                                timeRangeFilter = TimeRangeFilter.between(startToday, now)
                            )
                        )
                        val dedupSteps = allStepsAgg[StepsRecord.COUNT_TOTAL] ?: 0L
                        if (dedupSteps > 0L) {
                            result.put("todaySteps", dedupSteps)
                            result.put("stepsSource", "Health Connect")
                        }
                    }
                } catch (_: Exception) {}

                // 8. Calorias Ativas hoje
                try {
                    val calAgg = client.aggregate(
                        AggregateRequest(
                            metrics = setOf(ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL),
                            timeRangeFilter = TimeRangeFilter.between(startToday, now)
                        )
                    )
                    val activeKcal = calAgg[ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL]?.inKilocalories ?: 0.0
                    if (activeKcal > 0) {
                        result.put("todayActiveCaloriesKcal", activeKcal)
                    }
                } catch (_: Exception) {}

                // 9. Sono última noite
                try {
                    val sleepResp = client.readRecords(
                        ReadRecordsRequest(SleepSessionRecord::class, timeRangeFilter = TimeRangeFilter.between(now.minus(24L, ChronoUnit.HOURS), now))
                    )
                    val totalSleepMins = sleepResp.records
                        .filter { !it.endTime.isBefore(startToday) }
                        .sumOf { Duration.between(it.startTime, it.endTime).toMinutes() }
                    if (totalSleepMins > 0) {
                        result.put("lastSleepHours", Math.round((totalSleepMins / 60.0) * 10.0) / 10.0)
                    }
                } catch (_: Exception) {}

                // 10. Treinos recentes
                val workoutsArr = JSArray()
                try {
                    val exResp = client.readRecords(
                        ReadRecordsRequest(ExerciseSessionRecord::class, timeRangeFilter = TimeRangeFilter.between(startWorkouts, now))
                    )
                    for (session in exResp.records.sortedByDescending { it.startTime }) {
                        val mins = Duration.between(session.startTime, session.endTime).toMinutes()
                        val pkg = session.metadata.dataOrigin.packageName
                        val obj = JSObject()
                        obj.put("title", session.title?.takeIf { it.isNotBlank() } ?: "Treino")
                        obj.put("sourceApp", friendlySourceName(pkg))
                        obj.put("startTime", session.startTime.toString())
                        obj.put("durationMinutes", mins)
                        workoutsArr.put(obj)
                    }
                } catch (_: Exception) {}
                result.put("workouts", workoutsArr)

                call.resolve(result)
            } catch (e: Exception) {
                call.reject("Erro ao sincronizar Health Connect: ${e.message}")
            }
        }
    }
}
