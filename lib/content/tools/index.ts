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
}

export function getCodeToolContent(slug: string): ToolContent | undefined {
  return CODE_TOOL_CONTENT[slug]
}

/** Slugs whose page content is fully defined in code (used by the sitemap). */
export function getCodeToolSlugs(): string[] {
  return Object.keys(CODE_TOOL_CONTENT)
}
