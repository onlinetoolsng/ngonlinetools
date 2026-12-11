// 📁 lib/content/tools/index.ts
// Register every code-based tool content file here (slug -> content).
import type { ToolContent } from './types'
import electricityBillUnitsCalculator from './electricity-bill-units-calculator'
import landMeasurementConverter from './land-measurement-converter'
import ghanaLandSizeConverter from './ghana-land-size-converter'
import kenyaLandSizeConverter from './kenya-land-size-converter'
import nigeriaPayslipGenerator from './nigeria-payslip-generator'
import nigeriaCgpaDegreeClassChecker from './nigeria-cgpa-degree-class-checker'
import nigeriaPassportRenewalFeeCalculator from './nigeria-passport-renewal-fee-calculator'
import nigeriaGrasscutterFarmingCalculator from './nigeria-grasscutter-farming-calculator'
import nigeriaFgnSavingsBondCalculator from './nigeria-fgn-savings-bond-calculator'
import nigeriaIntercityTransportFareEstimator from './nigeria-intercity-transport-fare-estimator'
import nigeriaCarFuelConsumptionByModel from './nigeria-car-fuel-consumption-by-model'
import nigeriaMotorInsurancePremiumEstimator from './nigeria-motor-insurance-premium-estimator'
import ghanaLandPurchaseCostBreakdown from './ghana-land-purchase-cost-breakdown'
import nigeriaAgriculturalLoanFinder from './nigeria-agricultural-loan-finder'
import ghanaCocoaFarmingProfitCalculator from './ghana-cocoa-farming-profit-calculator'
import ghanaNhisRenewalFeeCalculator from './ghana-nhis-renewal-fee-calculator'
import vatRegistrationThresholdChecker from './vat-registration-threshold-checker'
import nigeriaDriversLicenceRenewalCalculator from './nigeria-drivers-licence-renewal-calculator'
import diyyaAmountCalculator from './diyya-amount-calculator'
import sadakiMahrCalculator from './sadaki-mahr-calculator'
import ugandaPayeNssfCalculator from './uganda-paye-nssf-calculator'
import nigeriaNelfundEligibilityChecker from './nigeria-nelfund-eligibility-checker'
import southAfricaNsfasEligibilityChecker from './south-africa-nsfas-eligibility-checker'
import southAfricaSrdGrantEligibilityChecker from './south-africa-srd-grant-eligibility-checker'
import publicHolidayDoublePayCalculator from './public-holiday-double-pay-calculator'
import maternityLeavePayCalculator from './maternity-leave-pay-calculator'
import kenyaNssfContributionCalculator from './kenya-nssf-contribution-calculator'
import nigeriaNhfContributionCalculator from './nigeria-nhf-contribution-calculator'
import nigeriaNonResidentTaxCalculator from './nigeria-non-resident-tax-calculator'
import nigeriaCryptoTaxCalculator from './nigeria-crypto-tax-calculator'
import nigeriaDevelopmentLevyCalculator from './nigeria-development-levy-calculator'
import nigeriaMultiStatePayeAllocator from './nigeria-multi-state-paye-allocator'
import nigeriaBonusTaxCalculator from './nigeria-bonus-tax-calculator'
import nigeriaTreasuryBillCalculator from './nigeria-treasury-bill-calculator'
import usdNgnCurrencyConverter from './usd-ngn-currency-converter'
import gpaPercentageScaleConverter from './gpa-percentage-scale-converter'
import africaTimeZoneConverter from './africa-time-zone-converter'
import nigeriaApplianceElectricityCostCalculator from './nigeria-appliance-electricity-cost-calculator'
import nigeriaHaulageTripCostCalculator from './nigeria-haulage-trip-cost-calculator'
import nigeriaDataPlanCostPerGbComparer from './nigeria-data-plan-cost-per-gb-comparer'
import nigeriaPosBusinessProfitCalculator from './nigeria-pos-business-profit-calculator'
import profitMarginMarkupCalculator from './profit-margin-markup-calculator'
import savingsChallengeCalculator from './savings-challenge-calculator'
import scorePercentageGradeCalculator from './score-percentage-grade-calculator'
import nigeriaBusinessBankAccountChecker from './nigeria-business-bank-account-checker'
import nigeriaNhisCoverageChecker from './nigeria-nhis-coverage-checker'
import southAfricaHospitalPlanVsMedicalAid from './south-africa-hospital-plan-vs-medical-aid'
import bridePriceAfricaComparator from './bride-price-africa-comparator'
import nigeriaBridePriceListCalculator from './nigeria-bride-price-list-calculator'
import nigeriaDiscoTariffBandLookup from './nigeria-disco-tariff-band-lookup'
import soleProprietorshipVsLimitedCompanySelector from './sole-proprietorship-vs-limited-company-selector'
import fuelPriceLitresCalculator from './fuel-price-litres-calculator'
import nigeriaRsaContributionTaxBenefitCalculator from './nigeria-rsa-contribution-tax-benefit-calculator'
import zambiaPayeNapsaPayslipCalculator from './zambia-paye-napsa-payslip-calculator'
import kenyaKraPinRegistrationChecklist from './kenya-kra-pin-registration-checklist'

import bmiBodyFatCalculator from './bmi-body-fat-calculator'
import cacBusinessNameGenerator from './cac-business-name-generator'
import capitalGainsTaxCalculator from './capital-gains-tax-calculator'
import companyIncomeTaxCalculator from './company-income-tax-calculator'
import contractorVsEmployeeClassifier from './contractor-vs-employee-classifier'
import dailyCalorieNigerianFoodCalculator from './daily-calorie-nigerian-food-calculator'
import dailyDevotional from './daily-devotional'
import effectiveTaxRateSimulator from './effective-tax-rate-simulator'
import egyptNetSalaryTaxCalculator from './egypt-net-salary-tax-calculator'
import ethiopiaVatCalculator from './ethiopia-vat-calculator'
import farmInputFertilizerCostCalculator from './farm-input-fertilizer-cost-calculator'
import farmLoanRepaymentCalculator from './farm-loan-repayment-calculator'
import generatorFuelVsSolarPaybackCalculator from './generator-fuel-vs-solar-payback-calculator'
import ghanaBridePriceCalculator from './ghana-bride-price-calculator'
import ghanaBusinessRegistrationCostCalculator from './ghana-business-registration-cost-calculator'
import ghanaPayeIncomeTaxCalculator from './ghana-paye-income-tax-calculator'
import ghanaSsnitContributionPensionCalculator from './ghana-ssnit-contribution-pension-calculator'
import googleContentQualityChecker from './google-content-quality-checker'
import groceryMealCostEstimator from './grocery-meal-cost-estimator'
import hospitalBillCostEstimator from './hospital-bill-cost-estimator'
import importDutyClearanceEstimator from './import-duty-clearance-estimator'
import investmentReturnsCalculator from './investment-returns-calculator'
import islamicPrayerTimesByLga from './islamic-prayer-times-by-lga'
import jambAggregateCalculator from './jamb-aggregate-calculator'
import kenyaKcseMeanGradeCalculator from './kenya-kcse-mean-grade-calculator'
import kenyaMpesaTransactionCostCalculator from './kenya-mpesa-transaction-cost-calculator'
import kenyaPayrollNetPayPayslipCalculator from './kenya-payroll-net-pay-payslip-calculator'
import loanRepaymentCalculator from './loan-repayment-calculator'
import moroccoVatCalculator from './morocco-vat-calculator'
import mortgageNhfAffordabilityCalculator from './mortgage-nhf-affordability-calculator'
import multiSourceIncomeTaxCalculator from './multi-source-income-tax-calculator'
import nigeriaAgroLandPlanner from './nigeria-agro-land-planner'
import nigeriaAjoEsusuTracker from './nigeria-ajo-esusu-tracker'
import nigeriaCacAnnualReturnsComplianceChecker from './nigeria-cac-annual-returns-compliance-checker'
import nigeriaCacRegistrationCalculator from './nigeria-cac-registration-calculator'
import nigeriaCatfishFarmingBreakEvenCalculator from './nigeria-catfish-farming-break-even-calculator'
import nigeriaConstructionCostEstimator from './nigeria-construction-cost-estimator'
import nigeriaCropYieldEstimator from './nigeria-crop-yield-estimator'
import nigeriaCryptoVsTraditionalComparator from './nigeria-crypto-vs-traditional-comparator'
import nigeriaEmergencyFundInsuranceCalculator from './nigeria-emergency-fund-insurance-calculator'
import nigeriaEmployeeTotalCostCalculator from './nigeria-employee-total-cost-calculator'
import nigeriaFreelancerSmeTaxEstimator from './nigeria-freelancer-sme-tax-estimator'
import nigeriaHajjUmrahBudgetPlanner from './nigeria-hajj-umrah-budget-planner'
import nigeriaInflationImpactSimulator from './nigeria-inflation-impact-simulator'
import nigeriaInvoiceGenerator from './nigeria-invoice-generator'
import nigeriaPayeTaxCalculator from './nigeria-paye-tax-calculator'
import nigeriaPayrollRunner from './nigeria-payroll-runner'
import nigeriaPropertyCostBreakdown from './nigeria-property-cost-breakdown'
import nigeriaRentReliefDeductionsOptimizer from './nigeria-rent-relief-deductions-optimizer'
import nigeriaRentalYieldRoiCalculator from './nigeria-rental-yield-roi-calculator'
import nigeriaRetirementPlanner from './nigeria-retirement-planner'
import nigeriaScholarshipEligibilityMatcher from './nigeria-scholarship-eligibility-matcher'
import nigeriaSchoolFeesTrueCostCalculator from './nigeria-school-fees-true-cost-calculator'
import nigeriaStockPortfolioTracker from './nigeria-stock-portfolio-tracker'
import nigeriaStudentLoanRepaymentEstimator from './nigeria-student-loan-repayment-estimator'
import nigeriaTripFuelCostCalculator from './nigeria-trip-fuel-cost-calculator'
import nigeriaWhtRateChecker from './nigeria-wht-rate-checker'
import nigeriaWhtSimulator from './nigeria-wht-simulator'
import pensionCalculator from './pension-calculator'
import poultryFarmStartupBreakEvenCalculator from './poultry-farm-startup-break-even-calculator'
import pregnancyDueDateTracker from './pregnancy-due-date-tracker'
import ramadanHijriPrayerTimetable from './ramadan-hijri-prayer-timetable'
import recipeMealCostCalculator from './recipe-meal-cost-calculator'
import savingsGoalPlanner from './savings-goal-planner'
import southAfrica13ThChequeBonusTaxCalculator from './south-africa-13th-cheque-bonus-tax-calculator'
import southAfricaBondRepaymentCalculator from './south-africa-bond-repayment-calculator'
import southAfricaLobolaBudgetPlanner from './south-africa-lobola-budget-planner'
import southAfricaMatricApsCalculator from './south-africa-matric-aps-calculator'
import southAfricaOvulationCalculator from './south-africa-ovulation-calculator'
import southAfricaPayeTaxCalculator from './south-africa-paye-tax-calculator'
import southAfricaProvidentFundRetirementWithdrawalTaxCalculator from './south-africa-provident-fund-retirement-withdrawal-tax-calculator'
import southAfricaSolarPaybackCalculator from './south-africa-solar-payback-calculator'
import southAfricaUifCalculator from './south-africa-uif-calculator'
import startupCostBreakEvenAnalyzer from './startup-cost-break-even-analyzer'
import titheCalculator from './tithe-calculator'
import universityCgpaTracker from './university-cgpa-tracker'
import waecNecoGradeCalculator from './waec-neco-grade-calculator'
import zakatCalculator from './zakat-calculator'

export const CODE_TOOL_CONTENT: Record<string, ToolContent> = {
  'electricity-bill-units-calculator': electricityBillUnitsCalculator,
  'land-measurement-converter': landMeasurementConverter,
  'ghana-land-size-converter': ghanaLandSizeConverter,
  'kenya-land-size-converter': kenyaLandSizeConverter,
  'nigeria-payslip-generator': nigeriaPayslipGenerator,
  'nigeria-cgpa-degree-class-checker': nigeriaCgpaDegreeClassChecker,
  'nigeria-passport-renewal-fee-calculator': nigeriaPassportRenewalFeeCalculator,
  'nigeria-grasscutter-farming-calculator': nigeriaGrasscutterFarmingCalculator,
  'nigeria-fgn-savings-bond-calculator': nigeriaFgnSavingsBondCalculator,
  'nigeria-intercity-transport-fare-estimator': nigeriaIntercityTransportFareEstimator,
  'nigeria-car-fuel-consumption-by-model': nigeriaCarFuelConsumptionByModel,
  'nigeria-motor-insurance-premium-estimator': nigeriaMotorInsurancePremiumEstimator,
  'ghana-land-purchase-cost-breakdown': ghanaLandPurchaseCostBreakdown,
  'nigeria-agricultural-loan-finder': nigeriaAgriculturalLoanFinder,
  'ghana-cocoa-farming-profit-calculator': ghanaCocoaFarmingProfitCalculator,
  'ghana-nhis-renewal-fee-calculator': ghanaNhisRenewalFeeCalculator,
  'vat-registration-threshold-checker': vatRegistrationThresholdChecker,
  'nigeria-drivers-licence-renewal-calculator': nigeriaDriversLicenceRenewalCalculator,
  'diyya-amount-calculator': diyyaAmountCalculator,
  'sadaki-mahr-calculator': sadakiMahrCalculator,
  'uganda-paye-nssf-calculator': ugandaPayeNssfCalculator,
  'nigeria-nelfund-eligibility-checker': nigeriaNelfundEligibilityChecker,
  'south-africa-nsfas-eligibility-checker': southAfricaNsfasEligibilityChecker,
  'south-africa-srd-grant-eligibility-checker': southAfricaSrdGrantEligibilityChecker,
  'public-holiday-double-pay-calculator': publicHolidayDoublePayCalculator,
  'maternity-leave-pay-calculator': maternityLeavePayCalculator,
  'kenya-nssf-contribution-calculator': kenyaNssfContributionCalculator,
  'nigeria-nhf-contribution-calculator': nigeriaNhfContributionCalculator,
  'nigeria-non-resident-tax-calculator': nigeriaNonResidentTaxCalculator,
  'nigeria-crypto-tax-calculator': nigeriaCryptoTaxCalculator,
  'nigeria-development-levy-calculator': nigeriaDevelopmentLevyCalculator,
  'nigeria-multi-state-paye-allocator': nigeriaMultiStatePayeAllocator,
  'nigeria-bonus-tax-calculator': nigeriaBonusTaxCalculator,
  'nigeria-treasury-bill-calculator': nigeriaTreasuryBillCalculator,
  'usd-ngn-currency-converter': usdNgnCurrencyConverter,
  'gpa-percentage-scale-converter': gpaPercentageScaleConverter,
  'africa-time-zone-converter': africaTimeZoneConverter,
  'nigeria-appliance-electricity-cost-calculator': nigeriaApplianceElectricityCostCalculator,
  'nigeria-haulage-trip-cost-calculator': nigeriaHaulageTripCostCalculator,
  'nigeria-data-plan-cost-per-gb-comparer': nigeriaDataPlanCostPerGbComparer,
  'nigeria-pos-business-profit-calculator': nigeriaPosBusinessProfitCalculator,
  'profit-margin-markup-calculator': profitMarginMarkupCalculator,
  'savings-challenge-calculator': savingsChallengeCalculator,
  'score-percentage-grade-calculator': scorePercentageGradeCalculator,
  'nigeria-business-bank-account-checker': nigeriaBusinessBankAccountChecker,
  'nigeria-nhis-coverage-checker': nigeriaNhisCoverageChecker,
  'south-africa-hospital-plan-vs-medical-aid': southAfricaHospitalPlanVsMedicalAid,
  'bride-price-africa-comparator': bridePriceAfricaComparator,
  'nigeria-bride-price-list-calculator': nigeriaBridePriceListCalculator,
  'nigeria-disco-tariff-band-lookup': nigeriaDiscoTariffBandLookup,
  'sole-proprietorship-vs-limited-company-selector': soleProprietorshipVsLimitedCompanySelector,
  'fuel-price-litres-calculator': fuelPriceLitresCalculator,
  'nigeria-rsa-contribution-tax-benefit-calculator': nigeriaRsaContributionTaxBenefitCalculator,
  'zambia-paye-napsa-payslip-calculator': zambiaPayeNapsaPayslipCalculator,
  'kenya-kra-pin-registration-checklist': kenyaKraPinRegistrationChecklist,
  'bmi-body-fat-calculator': bmiBodyFatCalculator,
  'cac-business-name-generator': cacBusinessNameGenerator,
  'capital-gains-tax-calculator': capitalGainsTaxCalculator,
  'company-income-tax-calculator': companyIncomeTaxCalculator,
  'contractor-vs-employee-classifier': contractorVsEmployeeClassifier,
  'daily-calorie-nigerian-food-calculator': dailyCalorieNigerianFoodCalculator,
  'daily-devotional': dailyDevotional,
  'effective-tax-rate-simulator': effectiveTaxRateSimulator,
  'egypt-net-salary-tax-calculator': egyptNetSalaryTaxCalculator,
  'ethiopia-vat-calculator': ethiopiaVatCalculator,
  'farm-input-fertilizer-cost-calculator': farmInputFertilizerCostCalculator,
  'farm-loan-repayment-calculator': farmLoanRepaymentCalculator,
  'generator-fuel-vs-solar-payback-calculator': generatorFuelVsSolarPaybackCalculator,
  'ghana-bride-price-calculator': ghanaBridePriceCalculator,
  'ghana-business-registration-cost-calculator': ghanaBusinessRegistrationCostCalculator,
  'ghana-paye-income-tax-calculator': ghanaPayeIncomeTaxCalculator,
  'ghana-ssnit-contribution-pension-calculator': ghanaSsnitContributionPensionCalculator,
  'google-content-quality-checker': googleContentQualityChecker,
  'grocery-meal-cost-estimator': groceryMealCostEstimator,
  'hospital-bill-cost-estimator': hospitalBillCostEstimator,
  'import-duty-clearance-estimator': importDutyClearanceEstimator,
  'investment-returns-calculator': investmentReturnsCalculator,
  'islamic-prayer-times-by-lga': islamicPrayerTimesByLga,
  'jamb-aggregate-calculator': jambAggregateCalculator,
  'kenya-kcse-mean-grade-calculator': kenyaKcseMeanGradeCalculator,
  'kenya-mpesa-transaction-cost-calculator': kenyaMpesaTransactionCostCalculator,
  'kenya-payroll-net-pay-payslip-calculator': kenyaPayrollNetPayPayslipCalculator,
  'loan-repayment-calculator': loanRepaymentCalculator,
  'morocco-vat-calculator': moroccoVatCalculator,
  'mortgage-nhf-affordability-calculator': mortgageNhfAffordabilityCalculator,
  'multi-source-income-tax-calculator': multiSourceIncomeTaxCalculator,
  'nigeria-agro-land-planner': nigeriaAgroLandPlanner,
  'nigeria-ajo-esusu-tracker': nigeriaAjoEsusuTracker,
  'nigeria-cac-annual-returns-compliance-checker': nigeriaCacAnnualReturnsComplianceChecker,
  'nigeria-cac-registration-calculator': nigeriaCacRegistrationCalculator,
  'nigeria-catfish-farming-break-even-calculator': nigeriaCatfishFarmingBreakEvenCalculator,
  'nigeria-construction-cost-estimator': nigeriaConstructionCostEstimator,
  'nigeria-crop-yield-estimator': nigeriaCropYieldEstimator,
  'nigeria-crypto-vs-traditional-comparator': nigeriaCryptoVsTraditionalComparator,
  'nigeria-emergency-fund-insurance-calculator': nigeriaEmergencyFundInsuranceCalculator,
  'nigeria-employee-total-cost-calculator': nigeriaEmployeeTotalCostCalculator,
  'nigeria-freelancer-sme-tax-estimator': nigeriaFreelancerSmeTaxEstimator,
  'nigeria-hajj-umrah-budget-planner': nigeriaHajjUmrahBudgetPlanner,
  'nigeria-inflation-impact-simulator': nigeriaInflationImpactSimulator,
  'nigeria-invoice-generator': nigeriaInvoiceGenerator,
  'nigeria-paye-tax-calculator': nigeriaPayeTaxCalculator,
  'nigeria-payroll-runner': nigeriaPayrollRunner,
  'nigeria-property-cost-breakdown': nigeriaPropertyCostBreakdown,
  'nigeria-rent-relief-deductions-optimizer': nigeriaRentReliefDeductionsOptimizer,
  'nigeria-rental-yield-roi-calculator': nigeriaRentalYieldRoiCalculator,
  'nigeria-retirement-planner': nigeriaRetirementPlanner,
  'nigeria-scholarship-eligibility-matcher': nigeriaScholarshipEligibilityMatcher,
  'nigeria-school-fees-true-cost-calculator': nigeriaSchoolFeesTrueCostCalculator,
  'nigeria-stock-portfolio-tracker': nigeriaStockPortfolioTracker,
  'nigeria-student-loan-repayment-estimator': nigeriaStudentLoanRepaymentEstimator,
  'nigeria-trip-fuel-cost-calculator': nigeriaTripFuelCostCalculator,
  'nigeria-wht-rate-checker': nigeriaWhtRateChecker,
  'nigeria-wht-simulator': nigeriaWhtSimulator,
  'pension-calculator': pensionCalculator,
  'poultry-farm-startup-break-even-calculator': poultryFarmStartupBreakEvenCalculator,
  'pregnancy-due-date-tracker': pregnancyDueDateTracker,
  'ramadan-hijri-prayer-timetable': ramadanHijriPrayerTimetable,
  'recipe-meal-cost-calculator': recipeMealCostCalculator,
  'savings-goal-planner': savingsGoalPlanner,
  'south-africa-13th-cheque-bonus-tax-calculator': southAfrica13ThChequeBonusTaxCalculator,
  'south-africa-bond-repayment-calculator': southAfricaBondRepaymentCalculator,
  'south-africa-lobola-budget-planner': southAfricaLobolaBudgetPlanner,
  'south-africa-matric-aps-calculator': southAfricaMatricApsCalculator,
  'south-africa-ovulation-calculator': southAfricaOvulationCalculator,
  'south-africa-paye-tax-calculator': southAfricaPayeTaxCalculator,
  'south-africa-provident-fund-retirement-withdrawal-tax-calculator': southAfricaProvidentFundRetirementWithdrawalTaxCalculator,
  'south-africa-solar-payback-calculator': southAfricaSolarPaybackCalculator,
  'south-africa-uif-calculator': southAfricaUifCalculator,
  'startup-cost-break-even-analyzer': startupCostBreakEvenAnalyzer,
  'tithe-calculator': titheCalculator,
  'university-cgpa-tracker': universityCgpaTracker,
  'waec-neco-grade-calculator': waecNecoGradeCalculator,
  'zakat-calculator': zakatCalculator,
}

export function getCodeToolContent(slug: string): ToolContent | undefined {
  return CODE_TOOL_CONTENT[slug]
}

/** Slugs whose page content is fully defined in code (used by the sitemap). */
export function getCodeToolSlugs(): string[] {
  return Object.keys(CODE_TOOL_CONTENT)
}
