/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccSecurityhubInsightConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#id DataAwsccSecurityhubInsight#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccSecurityhubInsightFiltersAwsAccountId {
}

export function dataAwsccSecurityhubInsightFiltersAwsAccountIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersAwsAccountId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersAwsAccountIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersAwsAccountId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersAwsAccountName {
}

export function dataAwsccSecurityhubInsightFiltersAwsAccountNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersAwsAccountName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersAwsAccountNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersAwsAccountName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersCompanyName {
}

export function dataAwsccSecurityhubInsightFiltersCompanyNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersCompanyName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersCompanyNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersCompanyName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId {
}

export function dataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId {
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName {
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue {
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValueToTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValueToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersComplianceStatus {
}

export function dataAwsccSecurityhubInsightFiltersComplianceStatusToTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersComplianceStatusToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersComplianceStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersConfidence {
}

export function dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct?: DataAwsccSecurityhubInsightFiltersConfidence): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersConfidence): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersConfidenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersConfidence | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersConfidence | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // eq - computed: true, optional: false, required: false
  public get eq() {
    return this.getNumberAttribute('eq');
  }

  // gte - computed: true, optional: false, required: false
  public get gte() {
    return this.getNumberAttribute('gte');
  }

  // lte - computed: true, optional: false, required: false
  public get lte() {
    return this.getNumberAttribute('lte');
  }
}

export class DataAwsccSecurityhubInsightFiltersConfidenceList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersConfidenceOutputReference {
    return new DataAwsccSecurityhubInsightFiltersConfidenceOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersCreatedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersCreatedAtDateRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersCreatedAtDateRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersCreatedAtDateRange | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersCreatedAtDateRange | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // unit - computed: true, optional: false, required: false
  public get unit() {
    return this.getStringAttribute('unit');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getNumberAttribute('value');
  }
}
export interface DataAwsccSecurityhubInsightFiltersCreatedAt {
}

export function dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersCreatedAt): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersCreatedAt): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersCreatedAt | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersCreatedAt | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // date_range - computed: true, optional: false, required: false
  private _dateRange = new DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference(this, "date_range");
  public get dateRange() {
    return this._dateRange;
  }

  // end - computed: true, optional: false, required: false
  public get end() {
    return this.getStringAttribute('end');
  }

  // start - computed: true, optional: false, required: false
  public get start() {
    return this.getStringAttribute('start');
  }
}

export class DataAwsccSecurityhubInsightFiltersCreatedAtList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference {
    return new DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersCriticality {
}

export function dataAwsccSecurityhubInsightFiltersCriticalityToTerraform(struct?: DataAwsccSecurityhubInsightFiltersCriticality): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersCriticalityToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersCriticality): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersDescription {
}

export function dataAwsccSecurityhubInsightFiltersDescriptionToTerraform(struct?: DataAwsccSecurityhubInsightFiltersDescription): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersDescriptionToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersDescription): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidenceToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidenceToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticalityToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticalityToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArnToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArnToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabelToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabelToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginalToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginalToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes {
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypesToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypesToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersFirstObservedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFirstObservedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersFirstObservedAt {
}

export function dataAwsccSecurityhubInsightFiltersFirstObservedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersFirstObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersFirstObservedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersFirstObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersGeneratorId {
}

export function dataAwsccSecurityhubInsightFiltersGeneratorIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersGeneratorId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersGeneratorIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersGeneratorId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersId {
}

export function dataAwsccSecurityhubInsightFiltersIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersId): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersId): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersIdOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersId | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersId | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // comparison - computed: true, optional: false, required: false
  public get comparison() {
    return this.getStringAttribute('comparison');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccSecurityhubInsightFiltersIdList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersIdOutputReference {
    return new DataAwsccSecurityhubInsightFiltersIdOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersKeyword {
}

export function dataAwsccSecurityhubInsightFiltersKeywordToTerraform(struct?: DataAwsccSecurityhubInsightFiltersKeyword): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersKeywordToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersKeyword): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersKeywordOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersKeyword | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersKeyword | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccSecurityhubInsightFiltersKeywordList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersKeywordOutputReference {
    return new DataAwsccSecurityhubInsightFiltersKeywordOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersLastObservedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersLastObservedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersLastObservedAt {
}

export function dataAwsccSecurityhubInsightFiltersLastObservedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersLastObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersLastObservedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersLastObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersMalwareName {
}

export function dataAwsccSecurityhubInsightFiltersMalwareNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersMalwareNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersMalwarePath {
}

export function dataAwsccSecurityhubInsightFiltersMalwarePathToTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwarePath): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersMalwarePathToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwarePath): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersMalwareState {
}

export function dataAwsccSecurityhubInsightFiltersMalwareStateToTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareState): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersMalwareStateToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareState): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersMalwareType {
}

export function dataAwsccSecurityhubInsightFiltersMalwareTypeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareType): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersMalwareTypeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersMalwareType): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain {
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationDomainToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationDomainToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4 {
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4ToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4ToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6 {
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6ToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6ToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkDestinationPort {
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationPortToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationPort): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkDestinationPortToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDestinationPort): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkDirection {
}

export function dataAwsccSecurityhubInsightFiltersNetworkDirectionToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDirection): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkDirectionToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkDirection): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkProtocol {
}

export function dataAwsccSecurityhubInsightFiltersNetworkProtocolToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkProtocol): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkProtocolToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkProtocol): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkSourceDomain {
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceDomainToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceDomain): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceDomainToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceDomain): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 {
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cidr - computed: true, optional: false, required: false
  public get cidr() {
    return this.getStringAttribute('cidr');
  }
}

export class DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference {
    return new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6 {
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceIpV6ToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceIpV6ToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkSourceMac {
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceMacToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceMac): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourceMacToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourceMac): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNetworkSourcePort {
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourcePortToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourcePort): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNetworkSourcePortToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNetworkSourcePort): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNoteText {
}

export function dataAwsccSecurityhubInsightFiltersNoteTextToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteText): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNoteTextToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteText): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNoteUpdatedAt {
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersNoteUpdatedBy {
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedByToTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedBy): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersNoteUpdatedByToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersNoteUpdatedBy): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessLaunchedAt {
}

export function dataAwsccSecurityhubInsightFiltersProcessLaunchedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessLaunchedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessName {
}

export function dataAwsccSecurityhubInsightFiltersProcessNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessParentPid {
}

export function dataAwsccSecurityhubInsightFiltersProcessParentPidToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessParentPid): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessParentPidToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessParentPid): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessPath {
}

export function dataAwsccSecurityhubInsightFiltersProcessPathToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessPath): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessPathToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessPath): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessPid {
}

export function dataAwsccSecurityhubInsightFiltersProcessPidToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessPid): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessPidToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessPid): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProcessTerminatedAt {
}

export function dataAwsccSecurityhubInsightFiltersProcessTerminatedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessTerminatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProcessTerminatedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProcessTerminatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProductArn {
}

export function dataAwsccSecurityhubInsightFiltersProductArnToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProductArnToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProductFields {
}

export function dataAwsccSecurityhubInsightFiltersProductFieldsToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductFields): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProductFieldsToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductFields): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersProductName {
}

export function dataAwsccSecurityhubInsightFiltersProductNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersProductNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersProductName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersRecommendationText {
}

export function dataAwsccSecurityhubInsightFiltersRecommendationTextToTerraform(struct?: DataAwsccSecurityhubInsightFiltersRecommendationText): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersRecommendationTextToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersRecommendationText): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersRecordState {
}

export function dataAwsccSecurityhubInsightFiltersRecordStateToTerraform(struct?: DataAwsccSecurityhubInsightFiltersRecordState): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersRecordStateToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersRecordState): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersRegion {
}

export function dataAwsccSecurityhubInsightFiltersRegionToTerraform(struct?: DataAwsccSecurityhubInsightFiltersRegion): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersRegionToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersRegion): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersRelatedFindingsId {
}

export function dataAwsccSecurityhubInsightFiltersRelatedFindingsIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersRelatedFindingsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersRelatedFindingsIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersRelatedFindingsId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn {
}

export function dataAwsccSecurityhubInsightFiltersRelatedFindingsProductArnToTerraform(struct?: DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersRelatedFindingsProductArnToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceApplicationArn {
}

export function dataAwsccSecurityhubInsightFiltersResourceApplicationArnToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceApplicationArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceApplicationArnToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceApplicationArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceApplicationName {
}

export function dataAwsccSecurityhubInsightFiltersResourceApplicationNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceApplicationName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceApplicationNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceApplicationName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArnToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArnToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4AddressesToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4AddressesToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6AddressesToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6AddressesToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses): any {
  return dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4ToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceTypeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceTypeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatusToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatusToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName {
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceContainerImageId {
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerImageIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerImageId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerImageIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerImageId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceContainerImageName {
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerImageNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerImageName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerImageNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerImageName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt {
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceContainerName {
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerNameToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerName): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceContainerNameToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceContainerName): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceDetailsOther {
}

export function dataAwsccSecurityhubInsightFiltersResourceDetailsOtherToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceDetailsOther): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceDetailsOtherToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceDetailsOther): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceId {
}

export function dataAwsccSecurityhubInsightFiltersResourceIdToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceId): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceIdToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceId): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourcePartition {
}

export function dataAwsccSecurityhubInsightFiltersResourcePartitionToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourcePartition): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourcePartitionToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourcePartition): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceRegion {
}

export function dataAwsccSecurityhubInsightFiltersResourceRegionToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceRegion): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceRegionToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceRegion): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersResourceTags {
}

export function dataAwsccSecurityhubInsightFiltersResourceTagsToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersResourceTagsToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersResourceTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersResourceTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // comparison - computed: true, optional: false, required: false
  public get comparison() {
    return this.getStringAttribute('comparison');
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccSecurityhubInsightFiltersResourceTagsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference {
    return new DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersResourceType {
}

export function dataAwsccSecurityhubInsightFiltersResourceTypeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceType): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersResourceTypeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersResourceType): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersSample {
}

export function dataAwsccSecurityhubInsightFiltersSampleToTerraform(struct?: DataAwsccSecurityhubInsightFiltersSample): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersSampleToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersSample): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersSampleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFiltersSample | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFiltersSample | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getBooleanAttribute('value');
  }
}

export class DataAwsccSecurityhubInsightFiltersSampleList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccSecurityhubInsightFiltersSampleOutputReference {
    return new DataAwsccSecurityhubInsightFiltersSampleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccSecurityhubInsightFiltersSeverityLabel {
}

export function dataAwsccSecurityhubInsightFiltersSeverityLabelToTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityLabel): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersSeverityLabelToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityLabel): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersSeverityNormalized {
}

export function dataAwsccSecurityhubInsightFiltersSeverityNormalizedToTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityNormalized): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersSeverityNormalizedToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityNormalized): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersSeverityProduct {
}

export function dataAwsccSecurityhubInsightFiltersSeverityProductToTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityProduct): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersSeverityProductToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersSeverityProduct): any {
  return dataAwsccSecurityhubInsightFiltersConfidenceToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersSourceUrl {
}

export function dataAwsccSecurityhubInsightFiltersSourceUrlToTerraform(struct?: DataAwsccSecurityhubInsightFiltersSourceUrl): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersSourceUrlToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersSourceUrl): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategoryToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategoryToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrlToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrlToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorTypeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorTypeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue {
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValueToTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValueToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersTitle {
}

export function dataAwsccSecurityhubInsightFiltersTitleToTerraform(struct?: DataAwsccSecurityhubInsightFiltersTitle): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersTitleToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersTitle): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersType {
}

export function dataAwsccSecurityhubInsightFiltersTypeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersType): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersTypeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersType): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange {
}

export function dataAwsccSecurityhubInsightFiltersUpdatedAtDateRangeToTerraform(struct?: DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersUpdatedAtDateRangeToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtDateRangeToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersUpdatedAt {
}

export function dataAwsccSecurityhubInsightFiltersUpdatedAtToTerraform(struct?: DataAwsccSecurityhubInsightFiltersUpdatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersUpdatedAtToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersUpdatedAt): any {
  return dataAwsccSecurityhubInsightFiltersCreatedAtToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersUserDefinedFields {
}

export function dataAwsccSecurityhubInsightFiltersUserDefinedFieldsToTerraform(struct?: DataAwsccSecurityhubInsightFiltersUserDefinedFields): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersUserDefinedFieldsToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersUserDefinedFields): any {
  return dataAwsccSecurityhubInsightFiltersResourceTagsToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersVerificationState {
}

export function dataAwsccSecurityhubInsightFiltersVerificationStateToTerraform(struct?: DataAwsccSecurityhubInsightFiltersVerificationState): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersVerificationStateToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersVerificationState): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable {
}

export function dataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailableToTerraform(struct?: DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailableToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable {
}

export function dataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailableToTerraform(struct?: DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailableToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersWorkflowState {
}

export function dataAwsccSecurityhubInsightFiltersWorkflowStateToTerraform(struct?: DataAwsccSecurityhubInsightFiltersWorkflowState): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersWorkflowStateToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersWorkflowState): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFiltersWorkflowStatus {
}

export function dataAwsccSecurityhubInsightFiltersWorkflowStatusToTerraform(struct?: DataAwsccSecurityhubInsightFiltersWorkflowStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToTerraform(struct);
}

export function dataAwsccSecurityhubInsightFiltersWorkflowStatusToHclTerraform(struct?: DataAwsccSecurityhubInsightFiltersWorkflowStatus): any {
  return dataAwsccSecurityhubInsightFiltersIdToHclTerraform(struct);
}
export interface DataAwsccSecurityhubInsightFilters {
}

export function dataAwsccSecurityhubInsightFiltersToTerraform(struct?: DataAwsccSecurityhubInsightFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccSecurityhubInsightFiltersToHclTerraform(struct?: DataAwsccSecurityhubInsightFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccSecurityhubInsightFiltersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccSecurityhubInsightFilters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccSecurityhubInsightFilters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // aws_account_id - computed: true, optional: false, required: false
  private _awsAccountId = new DataAwsccSecurityhubInsightFiltersIdList(this, "aws_account_id", false);
  public get awsAccountId() {
    return this._awsAccountId;
  }

  // aws_account_name - computed: true, optional: false, required: false
  private _awsAccountName = new DataAwsccSecurityhubInsightFiltersIdList(this, "aws_account_name", false);
  public get awsAccountName() {
    return this._awsAccountName;
  }

  // company_name - computed: true, optional: false, required: false
  private _companyName = new DataAwsccSecurityhubInsightFiltersIdList(this, "company_name", false);
  public get companyName() {
    return this._companyName;
  }

  // compliance_associated_standards_id - computed: true, optional: false, required: false
  private _complianceAssociatedStandardsId = new DataAwsccSecurityhubInsightFiltersIdList(this, "compliance_associated_standards_id", false);
  public get complianceAssociatedStandardsId() {
    return this._complianceAssociatedStandardsId;
  }

  // compliance_security_control_id - computed: true, optional: false, required: false
  private _complianceSecurityControlId = new DataAwsccSecurityhubInsightFiltersIdList(this, "compliance_security_control_id", false);
  public get complianceSecurityControlId() {
    return this._complianceSecurityControlId;
  }

  // compliance_security_control_parameters_name - computed: true, optional: false, required: false
  private _complianceSecurityControlParametersName = new DataAwsccSecurityhubInsightFiltersIdList(this, "compliance_security_control_parameters_name", false);
  public get complianceSecurityControlParametersName() {
    return this._complianceSecurityControlParametersName;
  }

  // compliance_security_control_parameters_value - computed: true, optional: false, required: false
  private _complianceSecurityControlParametersValue = new DataAwsccSecurityhubInsightFiltersIdList(this, "compliance_security_control_parameters_value", false);
  public get complianceSecurityControlParametersValue() {
    return this._complianceSecurityControlParametersValue;
  }

  // compliance_status - computed: true, optional: false, required: false
  private _complianceStatus = new DataAwsccSecurityhubInsightFiltersIdList(this, "compliance_status", false);
  public get complianceStatus() {
    return this._complianceStatus;
  }

  // confidence - computed: true, optional: false, required: false
  private _confidence = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "confidence", false);
  public get confidence() {
    return this._confidence;
  }

  // created_at - computed: true, optional: false, required: false
  private _createdAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "created_at", false);
  public get createdAt() {
    return this._createdAt;
  }

  // criticality - computed: true, optional: false, required: false
  private _criticality = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "criticality", false);
  public get criticality() {
    return this._criticality;
  }

  // description - computed: true, optional: false, required: false
  private _description = new DataAwsccSecurityhubInsightFiltersIdList(this, "description", false);
  public get description() {
    return this._description;
  }

  // finding_provider_fields_confidence - computed: true, optional: false, required: false
  private _findingProviderFieldsConfidence = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "finding_provider_fields_confidence", false);
  public get findingProviderFieldsConfidence() {
    return this._findingProviderFieldsConfidence;
  }

  // finding_provider_fields_criticality - computed: true, optional: false, required: false
  private _findingProviderFieldsCriticality = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "finding_provider_fields_criticality", false);
  public get findingProviderFieldsCriticality() {
    return this._findingProviderFieldsCriticality;
  }

  // finding_provider_fields_related_findings_id - computed: true, optional: false, required: false
  private _findingProviderFieldsRelatedFindingsId = new DataAwsccSecurityhubInsightFiltersIdList(this, "finding_provider_fields_related_findings_id", false);
  public get findingProviderFieldsRelatedFindingsId() {
    return this._findingProviderFieldsRelatedFindingsId;
  }

  // finding_provider_fields_related_findings_product_arn - computed: true, optional: false, required: false
  private _findingProviderFieldsRelatedFindingsProductArn = new DataAwsccSecurityhubInsightFiltersIdList(this, "finding_provider_fields_related_findings_product_arn", false);
  public get findingProviderFieldsRelatedFindingsProductArn() {
    return this._findingProviderFieldsRelatedFindingsProductArn;
  }

  // finding_provider_fields_severity_label - computed: true, optional: false, required: false
  private _findingProviderFieldsSeverityLabel = new DataAwsccSecurityhubInsightFiltersIdList(this, "finding_provider_fields_severity_label", false);
  public get findingProviderFieldsSeverityLabel() {
    return this._findingProviderFieldsSeverityLabel;
  }

  // finding_provider_fields_severity_original - computed: true, optional: false, required: false
  private _findingProviderFieldsSeverityOriginal = new DataAwsccSecurityhubInsightFiltersIdList(this, "finding_provider_fields_severity_original", false);
  public get findingProviderFieldsSeverityOriginal() {
    return this._findingProviderFieldsSeverityOriginal;
  }

  // finding_provider_fields_types - computed: true, optional: false, required: false
  private _findingProviderFieldsTypes = new DataAwsccSecurityhubInsightFiltersIdList(this, "finding_provider_fields_types", false);
  public get findingProviderFieldsTypes() {
    return this._findingProviderFieldsTypes;
  }

  // first_observed_at - computed: true, optional: false, required: false
  private _firstObservedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "first_observed_at", false);
  public get firstObservedAt() {
    return this._firstObservedAt;
  }

  // generator_id - computed: true, optional: false, required: false
  private _generatorId = new DataAwsccSecurityhubInsightFiltersIdList(this, "generator_id", false);
  public get generatorId() {
    return this._generatorId;
  }

  // id - computed: true, optional: false, required: false
  private _id = new DataAwsccSecurityhubInsightFiltersIdList(this, "id", false);
  public get id() {
    return this._id;
  }

  // keyword - computed: true, optional: false, required: false
  private _keyword = new DataAwsccSecurityhubInsightFiltersKeywordList(this, "keyword", false);
  public get keyword() {
    return this._keyword;
  }

  // last_observed_at - computed: true, optional: false, required: false
  private _lastObservedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "last_observed_at", false);
  public get lastObservedAt() {
    return this._lastObservedAt;
  }

  // malware_name - computed: true, optional: false, required: false
  private _malwareName = new DataAwsccSecurityhubInsightFiltersIdList(this, "malware_name", false);
  public get malwareName() {
    return this._malwareName;
  }

  // malware_path - computed: true, optional: false, required: false
  private _malwarePath = new DataAwsccSecurityhubInsightFiltersIdList(this, "malware_path", false);
  public get malwarePath() {
    return this._malwarePath;
  }

  // malware_state - computed: true, optional: false, required: false
  private _malwareState = new DataAwsccSecurityhubInsightFiltersIdList(this, "malware_state", false);
  public get malwareState() {
    return this._malwareState;
  }

  // malware_type - computed: true, optional: false, required: false
  private _malwareType = new DataAwsccSecurityhubInsightFiltersIdList(this, "malware_type", false);
  public get malwareType() {
    return this._malwareType;
  }

  // network_destination_domain - computed: true, optional: false, required: false
  private _networkDestinationDomain = new DataAwsccSecurityhubInsightFiltersIdList(this, "network_destination_domain", false);
  public get networkDestinationDomain() {
    return this._networkDestinationDomain;
  }

  // network_destination_ip_v4 - computed: true, optional: false, required: false
  private _networkDestinationIpV4 = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "network_destination_ip_v4", false);
  public get networkDestinationIpV4() {
    return this._networkDestinationIpV4;
  }

  // network_destination_ip_v6 - computed: true, optional: false, required: false
  private _networkDestinationIpV6 = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "network_destination_ip_v6", false);
  public get networkDestinationIpV6() {
    return this._networkDestinationIpV6;
  }

  // network_destination_port - computed: true, optional: false, required: false
  private _networkDestinationPort = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "network_destination_port", false);
  public get networkDestinationPort() {
    return this._networkDestinationPort;
  }

  // network_direction - computed: true, optional: false, required: false
  private _networkDirection = new DataAwsccSecurityhubInsightFiltersIdList(this, "network_direction", false);
  public get networkDirection() {
    return this._networkDirection;
  }

  // network_protocol - computed: true, optional: false, required: false
  private _networkProtocol = new DataAwsccSecurityhubInsightFiltersIdList(this, "network_protocol", false);
  public get networkProtocol() {
    return this._networkProtocol;
  }

  // network_source_domain - computed: true, optional: false, required: false
  private _networkSourceDomain = new DataAwsccSecurityhubInsightFiltersIdList(this, "network_source_domain", false);
  public get networkSourceDomain() {
    return this._networkSourceDomain;
  }

  // network_source_ip_v4 - computed: true, optional: false, required: false
  private _networkSourceIpV4 = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "network_source_ip_v4", false);
  public get networkSourceIpV4() {
    return this._networkSourceIpV4;
  }

  // network_source_ip_v6 - computed: true, optional: false, required: false
  private _networkSourceIpV6 = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "network_source_ip_v6", false);
  public get networkSourceIpV6() {
    return this._networkSourceIpV6;
  }

  // network_source_mac - computed: true, optional: false, required: false
  private _networkSourceMac = new DataAwsccSecurityhubInsightFiltersIdList(this, "network_source_mac", false);
  public get networkSourceMac() {
    return this._networkSourceMac;
  }

  // network_source_port - computed: true, optional: false, required: false
  private _networkSourcePort = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "network_source_port", false);
  public get networkSourcePort() {
    return this._networkSourcePort;
  }

  // note_text - computed: true, optional: false, required: false
  private _noteText = new DataAwsccSecurityhubInsightFiltersIdList(this, "note_text", false);
  public get noteText() {
    return this._noteText;
  }

  // note_updated_at - computed: true, optional: false, required: false
  private _noteUpdatedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "note_updated_at", false);
  public get noteUpdatedAt() {
    return this._noteUpdatedAt;
  }

  // note_updated_by - computed: true, optional: false, required: false
  private _noteUpdatedBy = new DataAwsccSecurityhubInsightFiltersIdList(this, "note_updated_by", false);
  public get noteUpdatedBy() {
    return this._noteUpdatedBy;
  }

  // process_launched_at - computed: true, optional: false, required: false
  private _processLaunchedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "process_launched_at", false);
  public get processLaunchedAt() {
    return this._processLaunchedAt;
  }

  // process_name - computed: true, optional: false, required: false
  private _processName = new DataAwsccSecurityhubInsightFiltersIdList(this, "process_name", false);
  public get processName() {
    return this._processName;
  }

  // process_parent_pid - computed: true, optional: false, required: false
  private _processParentPid = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "process_parent_pid", false);
  public get processParentPid() {
    return this._processParentPid;
  }

  // process_path - computed: true, optional: false, required: false
  private _processPath = new DataAwsccSecurityhubInsightFiltersIdList(this, "process_path", false);
  public get processPath() {
    return this._processPath;
  }

  // process_pid - computed: true, optional: false, required: false
  private _processPid = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "process_pid", false);
  public get processPid() {
    return this._processPid;
  }

  // process_terminated_at - computed: true, optional: false, required: false
  private _processTerminatedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "process_terminated_at", false);
  public get processTerminatedAt() {
    return this._processTerminatedAt;
  }

  // product_arn - computed: true, optional: false, required: false
  private _productArn = new DataAwsccSecurityhubInsightFiltersIdList(this, "product_arn", false);
  public get productArn() {
    return this._productArn;
  }

  // product_fields - computed: true, optional: false, required: false
  private _productFields = new DataAwsccSecurityhubInsightFiltersResourceTagsList(this, "product_fields", false);
  public get productFields() {
    return this._productFields;
  }

  // product_name - computed: true, optional: false, required: false
  private _productName = new DataAwsccSecurityhubInsightFiltersIdList(this, "product_name", false);
  public get productName() {
    return this._productName;
  }

  // recommendation_text - computed: true, optional: false, required: false
  private _recommendationText = new DataAwsccSecurityhubInsightFiltersIdList(this, "recommendation_text", false);
  public get recommendationText() {
    return this._recommendationText;
  }

  // record_state - computed: true, optional: false, required: false
  private _recordState = new DataAwsccSecurityhubInsightFiltersIdList(this, "record_state", false);
  public get recordState() {
    return this._recordState;
  }

  // region - computed: true, optional: false, required: false
  private _region = new DataAwsccSecurityhubInsightFiltersIdList(this, "region", false);
  public get region() {
    return this._region;
  }

  // related_findings_id - computed: true, optional: false, required: false
  private _relatedFindingsId = new DataAwsccSecurityhubInsightFiltersIdList(this, "related_findings_id", false);
  public get relatedFindingsId() {
    return this._relatedFindingsId;
  }

  // related_findings_product_arn - computed: true, optional: false, required: false
  private _relatedFindingsProductArn = new DataAwsccSecurityhubInsightFiltersIdList(this, "related_findings_product_arn", false);
  public get relatedFindingsProductArn() {
    return this._relatedFindingsProductArn;
  }

  // resource_application_arn - computed: true, optional: false, required: false
  private _resourceApplicationArn = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_application_arn", false);
  public get resourceApplicationArn() {
    return this._resourceApplicationArn;
  }

  // resource_application_name - computed: true, optional: false, required: false
  private _resourceApplicationName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_application_name", false);
  public get resourceApplicationName() {
    return this._resourceApplicationName;
  }

  // resource_aws_ec_2_instance_iam_instance_profile_arn - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceIamInstanceProfileArn = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_iam_instance_profile_arn", false);
  public get resourceAwsEc2InstanceIamInstanceProfileArn() {
    return this._resourceAwsEc2InstanceIamInstanceProfileArn;
  }

  // resource_aws_ec_2_instance_image_id - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceImageId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_image_id", false);
  public get resourceAwsEc2InstanceImageId() {
    return this._resourceAwsEc2InstanceImageId;
  }

  // resource_aws_ec_2_instance_ip_v4_addresses - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceIpV4Addresses = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "resource_aws_ec_2_instance_ip_v4_addresses", false);
  public get resourceAwsEc2InstanceIpV4Addresses() {
    return this._resourceAwsEc2InstanceIpV4Addresses;
  }

  // resource_aws_ec_2_instance_ip_v6_addresses - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceIpV6Addresses = new DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(this, "resource_aws_ec_2_instance_ip_v6_addresses", false);
  public get resourceAwsEc2InstanceIpV6Addresses() {
    return this._resourceAwsEc2InstanceIpV6Addresses;
  }

  // resource_aws_ec_2_instance_key_name - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceKeyName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_key_name", false);
  public get resourceAwsEc2InstanceKeyName() {
    return this._resourceAwsEc2InstanceKeyName;
  }

  // resource_aws_ec_2_instance_launched_at - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceLaunchedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "resource_aws_ec_2_instance_launched_at", false);
  public get resourceAwsEc2InstanceLaunchedAt() {
    return this._resourceAwsEc2InstanceLaunchedAt;
  }

  // resource_aws_ec_2_instance_subnet_id - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceSubnetId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_subnet_id", false);
  public get resourceAwsEc2InstanceSubnetId() {
    return this._resourceAwsEc2InstanceSubnetId;
  }

  // resource_aws_ec_2_instance_type - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceType = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_type", false);
  public get resourceAwsEc2InstanceType() {
    return this._resourceAwsEc2InstanceType;
  }

  // resource_aws_ec_2_instance_vpc_id - computed: true, optional: false, required: false
  private _resourceAwsEc2InstanceVpcId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_ec_2_instance_vpc_id", false);
  public get resourceAwsEc2InstanceVpcId() {
    return this._resourceAwsEc2InstanceVpcId;
  }

  // resource_aws_iam_access_key_created_at - computed: true, optional: false, required: false
  private _resourceAwsIamAccessKeyCreatedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "resource_aws_iam_access_key_created_at", false);
  public get resourceAwsIamAccessKeyCreatedAt() {
    return this._resourceAwsIamAccessKeyCreatedAt;
  }

  // resource_aws_iam_access_key_principal_name - computed: true, optional: false, required: false
  private _resourceAwsIamAccessKeyPrincipalName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_iam_access_key_principal_name", false);
  public get resourceAwsIamAccessKeyPrincipalName() {
    return this._resourceAwsIamAccessKeyPrincipalName;
  }

  // resource_aws_iam_access_key_status - computed: true, optional: false, required: false
  private _resourceAwsIamAccessKeyStatus = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_iam_access_key_status", false);
  public get resourceAwsIamAccessKeyStatus() {
    return this._resourceAwsIamAccessKeyStatus;
  }

  // resource_aws_iam_access_key_user_name - computed: true, optional: false, required: false
  private _resourceAwsIamAccessKeyUserName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_iam_access_key_user_name", false);
  public get resourceAwsIamAccessKeyUserName() {
    return this._resourceAwsIamAccessKeyUserName;
  }

  // resource_aws_iam_user_user_name - computed: true, optional: false, required: false
  private _resourceAwsIamUserUserName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_iam_user_user_name", false);
  public get resourceAwsIamUserUserName() {
    return this._resourceAwsIamUserUserName;
  }

  // resource_aws_s3_bucket_owner_id - computed: true, optional: false, required: false
  private _resourceAwsS3BucketOwnerId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_s3_bucket_owner_id", false);
  public get resourceAwsS3BucketOwnerId() {
    return this._resourceAwsS3BucketOwnerId;
  }

  // resource_aws_s3_bucket_owner_name - computed: true, optional: false, required: false
  private _resourceAwsS3BucketOwnerName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_aws_s3_bucket_owner_name", false);
  public get resourceAwsS3BucketOwnerName() {
    return this._resourceAwsS3BucketOwnerName;
  }

  // resource_container_image_id - computed: true, optional: false, required: false
  private _resourceContainerImageId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_container_image_id", false);
  public get resourceContainerImageId() {
    return this._resourceContainerImageId;
  }

  // resource_container_image_name - computed: true, optional: false, required: false
  private _resourceContainerImageName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_container_image_name", false);
  public get resourceContainerImageName() {
    return this._resourceContainerImageName;
  }

  // resource_container_launched_at - computed: true, optional: false, required: false
  private _resourceContainerLaunchedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "resource_container_launched_at", false);
  public get resourceContainerLaunchedAt() {
    return this._resourceContainerLaunchedAt;
  }

  // resource_container_name - computed: true, optional: false, required: false
  private _resourceContainerName = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_container_name", false);
  public get resourceContainerName() {
    return this._resourceContainerName;
  }

  // resource_details_other - computed: true, optional: false, required: false
  private _resourceDetailsOther = new DataAwsccSecurityhubInsightFiltersResourceTagsList(this, "resource_details_other", false);
  public get resourceDetailsOther() {
    return this._resourceDetailsOther;
  }

  // resource_id - computed: true, optional: false, required: false
  private _resourceId = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_id", false);
  public get resourceId() {
    return this._resourceId;
  }

  // resource_partition - computed: true, optional: false, required: false
  private _resourcePartition = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_partition", false);
  public get resourcePartition() {
    return this._resourcePartition;
  }

  // resource_region - computed: true, optional: false, required: false
  private _resourceRegion = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_region", false);
  public get resourceRegion() {
    return this._resourceRegion;
  }

  // resource_tags - computed: true, optional: false, required: false
  private _resourceTags = new DataAwsccSecurityhubInsightFiltersResourceTagsList(this, "resource_tags", false);
  public get resourceTags() {
    return this._resourceTags;
  }

  // resource_type - computed: true, optional: false, required: false
  private _resourceType = new DataAwsccSecurityhubInsightFiltersIdList(this, "resource_type", false);
  public get resourceType() {
    return this._resourceType;
  }

  // sample - computed: true, optional: false, required: false
  private _sample = new DataAwsccSecurityhubInsightFiltersSampleList(this, "sample", false);
  public get sample() {
    return this._sample;
  }

  // severity_label - computed: true, optional: false, required: false
  private _severityLabel = new DataAwsccSecurityhubInsightFiltersIdList(this, "severity_label", false);
  public get severityLabel() {
    return this._severityLabel;
  }

  // severity_normalized - computed: true, optional: false, required: false
  private _severityNormalized = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "severity_normalized", false);
  public get severityNormalized() {
    return this._severityNormalized;
  }

  // severity_product - computed: true, optional: false, required: false
  private _severityProduct = new DataAwsccSecurityhubInsightFiltersConfidenceList(this, "severity_product", false);
  public get severityProduct() {
    return this._severityProduct;
  }

  // source_url - computed: true, optional: false, required: false
  private _sourceUrl = new DataAwsccSecurityhubInsightFiltersIdList(this, "source_url", false);
  public get sourceUrl() {
    return this._sourceUrl;
  }

  // threat_intel_indicator_category - computed: true, optional: false, required: false
  private _threatIntelIndicatorCategory = new DataAwsccSecurityhubInsightFiltersIdList(this, "threat_intel_indicator_category", false);
  public get threatIntelIndicatorCategory() {
    return this._threatIntelIndicatorCategory;
  }

  // threat_intel_indicator_last_observed_at - computed: true, optional: false, required: false
  private _threatIntelIndicatorLastObservedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "threat_intel_indicator_last_observed_at", false);
  public get threatIntelIndicatorLastObservedAt() {
    return this._threatIntelIndicatorLastObservedAt;
  }

  // threat_intel_indicator_source - computed: true, optional: false, required: false
  private _threatIntelIndicatorSource = new DataAwsccSecurityhubInsightFiltersIdList(this, "threat_intel_indicator_source", false);
  public get threatIntelIndicatorSource() {
    return this._threatIntelIndicatorSource;
  }

  // threat_intel_indicator_source_url - computed: true, optional: false, required: false
  private _threatIntelIndicatorSourceUrl = new DataAwsccSecurityhubInsightFiltersIdList(this, "threat_intel_indicator_source_url", false);
  public get threatIntelIndicatorSourceUrl() {
    return this._threatIntelIndicatorSourceUrl;
  }

  // threat_intel_indicator_type - computed: true, optional: false, required: false
  private _threatIntelIndicatorType = new DataAwsccSecurityhubInsightFiltersIdList(this, "threat_intel_indicator_type", false);
  public get threatIntelIndicatorType() {
    return this._threatIntelIndicatorType;
  }

  // threat_intel_indicator_value - computed: true, optional: false, required: false
  private _threatIntelIndicatorValue = new DataAwsccSecurityhubInsightFiltersIdList(this, "threat_intel_indicator_value", false);
  public get threatIntelIndicatorValue() {
    return this._threatIntelIndicatorValue;
  }

  // title - computed: true, optional: false, required: false
  private _title = new DataAwsccSecurityhubInsightFiltersIdList(this, "title", false);
  public get title() {
    return this._title;
  }

  // type - computed: true, optional: false, required: false
  private _type = new DataAwsccSecurityhubInsightFiltersIdList(this, "type", false);
  public get type() {
    return this._type;
  }

  // updated_at - computed: true, optional: false, required: false
  private _updatedAt = new DataAwsccSecurityhubInsightFiltersCreatedAtList(this, "updated_at", false);
  public get updatedAt() {
    return this._updatedAt;
  }

  // user_defined_fields - computed: true, optional: false, required: false
  private _userDefinedFields = new DataAwsccSecurityhubInsightFiltersResourceTagsList(this, "user_defined_fields", false);
  public get userDefinedFields() {
    return this._userDefinedFields;
  }

  // verification_state - computed: true, optional: false, required: false
  private _verificationState = new DataAwsccSecurityhubInsightFiltersIdList(this, "verification_state", false);
  public get verificationState() {
    return this._verificationState;
  }

  // vulnerabilities_exploit_available - computed: true, optional: false, required: false
  private _vulnerabilitiesExploitAvailable = new DataAwsccSecurityhubInsightFiltersIdList(this, "vulnerabilities_exploit_available", false);
  public get vulnerabilitiesExploitAvailable() {
    return this._vulnerabilitiesExploitAvailable;
  }

  // vulnerabilities_fix_available - computed: true, optional: false, required: false
  private _vulnerabilitiesFixAvailable = new DataAwsccSecurityhubInsightFiltersIdList(this, "vulnerabilities_fix_available", false);
  public get vulnerabilitiesFixAvailable() {
    return this._vulnerabilitiesFixAvailable;
  }

  // workflow_state - computed: true, optional: false, required: false
  private _workflowState = new DataAwsccSecurityhubInsightFiltersIdList(this, "workflow_state", false);
  public get workflowState() {
    return this._workflowState;
  }

  // workflow_status - computed: true, optional: false, required: false
  private _workflowStatus = new DataAwsccSecurityhubInsightFiltersIdList(this, "workflow_status", false);
  public get workflowStatus() {
    return this._workflowStatus;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight awscc_securityhub_insight}
*/
export class DataAwsccSecurityhubInsight extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_securityhub_insight";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccSecurityhubInsight resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccSecurityhubInsight to import
  * @param importFromId The id of the existing DataAwsccSecurityhubInsight that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccSecurityhubInsight to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_securityhub_insight", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight awscc_securityhub_insight} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccSecurityhubInsightConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccSecurityhubInsightConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_securityhub_insight',
      terraformGeneratorMetadata: {
        providerName: 'awscc',
        providerVersion: '1.112.0',
        providerVersionConstraint: '~> 1.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._id = config.id;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // filters - computed: true, optional: false, required: false
  private _filters = new DataAwsccSecurityhubInsightFiltersOutputReference(this, "filters");
  public get filters() {
    return this._filters;
  }

  // group_by_attribute - computed: true, optional: false, required: false
  public get groupByAttribute() {
    return this.getStringAttribute('group_by_attribute');
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // insight_arn - computed: true, optional: false, required: false
  public get insightArn() {
    return this.getStringAttribute('insight_arn');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      id: cdktn.stringToTerraform(this._id),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
