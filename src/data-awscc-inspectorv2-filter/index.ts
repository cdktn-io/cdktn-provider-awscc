/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/inspectorv2_filter
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccInspectorv2FilterConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/inspectorv2_filter#id DataAwsccInspectorv2Filter#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccInspectorv2FilterFilterCriteriaAwsAccountId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaAwsAccountIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaAwsAccountId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaAwsAccountIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaAwsAccountId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorName {
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorNameToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorNameToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorTags {
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorTagsToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorTags): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorTagsToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityDetectorTags): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityFilePath {
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityFilePathToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityFilePath): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityFilePathToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaCodeVulnerabilityFilePath): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaComponentId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaComponentIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaComponentId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaComponentIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaComponentId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaComponentType {
}

export function dataAwsccInspectorv2FilterFilterCriteriaComponentTypeToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaComponentType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaComponentTypeToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaComponentType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceImageId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceImageIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceImageId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceImageIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceImageId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceSubnetId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceSubnetIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceSubnetId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceSubnetIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceSubnetId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceVpcId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceVpcIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceVpcId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEc2InstanceVpcIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEc2InstanceVpcId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageArchitecture {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageArchitectureToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageArchitecture): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageArchitectureToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageArchitecture): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageHash {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageHashToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageHash): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageHashToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageHash): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageInUseCount {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageInUseCountToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageInUseCount): any {
  return dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageInUseCountToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageInUseCount): any {
  return dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImagePushedAt {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImagePushedAtToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImagePushedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImagePushedAtToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImagePushedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageRegistry {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageRegistryToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageRegistry): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageRegistryToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageRegistry): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageRepositoryName {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageRepositoryNameToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageRepositoryName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageRepositoryNameToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageRepositoryName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEcrImageTags {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageTagsToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageTags): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaEcrImageTagsToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEcrImageTags): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaEpssScore {
}

export function dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEpssScore): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaEpssScore): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaEpssScoreOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaEpssScore | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaEpssScore | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // lower_inclusive - computed: true, optional: false, required: false
  public get lowerInclusive() {
    return this.getNumberAttribute('lower_inclusive');
  }

  // upper_inclusive - computed: true, optional: false, required: false
  public get upperInclusive() {
    return this.getNumberAttribute('upper_inclusive');
  }
}

export class DataAwsccInspectorv2FilterFilterCriteriaEpssScoreList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaEpssScoreOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaEpssScoreOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaExploitAvailable {
}

export function dataAwsccInspectorv2FilterFilterCriteriaExploitAvailableToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaExploitAvailable): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaExploitAvailableToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaExploitAvailable): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaFindingArn {
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingArnToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingArnToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaFindingStatus {
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingStatusToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingStatus): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingStatusToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingStatus): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaFindingType {
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingTypeToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaFindingTypeToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFindingType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaFirstObservedAt {
}

export function dataAwsccInspectorv2FilterFilterCriteriaFirstObservedAtToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFirstObservedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaFirstObservedAtToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFirstObservedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaFixAvailable {
}

export function dataAwsccInspectorv2FilterFilterCriteriaFixAvailableToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFixAvailable): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaFixAvailableToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaFixAvailable): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaInspectorScore {
}

export function dataAwsccInspectorv2FilterFilterCriteriaInspectorScoreToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaInspectorScore): any {
  return dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaInspectorScoreToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaInspectorScore): any {
  return dataAwsccInspectorv2FilterFilterCriteriaEpssScoreToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionExecutionRoleArn {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionExecutionRoleArnToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionExecutionRoleArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionExecutionRoleArnToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionExecutionRoleArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLastModifiedAt {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLastModifiedAtToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLastModifiedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLastModifiedAtToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLastModifiedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLayers {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLayersToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLayers): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLayersToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionLayers): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionName {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionNameToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionNameToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionName): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionRuntime {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionRuntimeToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionRuntime): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionRuntimeToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLambdaFunctionRuntime): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaLastObservedAt {
}

export function dataAwsccInspectorv2FilterFilterCriteriaLastObservedAtToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLastObservedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaLastObservedAtToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaLastObservedAt): any {
  return dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaNetworkProtocol {
}

export function dataAwsccInspectorv2FilterFilterCriteriaNetworkProtocolToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaNetworkProtocol): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaNetworkProtocolToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaNetworkProtocol): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaPortRange {
}

export function dataAwsccInspectorv2FilterFilterCriteriaPortRangeToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaPortRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaPortRangeToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaPortRange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaPortRangeOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaPortRange | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaPortRange | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // begin_inclusive - computed: true, optional: false, required: false
  public get beginInclusive() {
    return this.getNumberAttribute('begin_inclusive');
  }

  // end_inclusive - computed: true, optional: false, required: false
  public get endInclusive() {
    return this.getNumberAttribute('end_inclusive');
  }
}

export class DataAwsccInspectorv2FilterFilterCriteriaPortRangeList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaPortRangeOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaPortRangeOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaRelatedVulnerabilities {
}

export function dataAwsccInspectorv2FilterFilterCriteriaRelatedVulnerabilitiesToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaRelatedVulnerabilities): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaRelatedVulnerabilitiesToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaRelatedVulnerabilities): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaResourceId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaResourceIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaResourceIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaResourceTags {
}

export function dataAwsccInspectorv2FilterFilterCriteriaResourceTagsToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaResourceTagsToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaResourceTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaResourceTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaResourceTags | undefined) {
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

export class DataAwsccInspectorv2FilterFilterCriteriaResourceTagsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaResourceTagsOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaResourceTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaResourceType {
}

export function dataAwsccInspectorv2FilterFilterCriteriaResourceTypeToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaResourceTypeToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaResourceType): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaSeverity {
}

export function dataAwsccInspectorv2FilterFilterCriteriaSeverityToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaSeverity): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaSeverityToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaSeverity): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaTitle {
}

export function dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaTitle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaTitle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaTitleOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaTitle | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaTitle | undefined) {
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

export class DataAwsccInspectorv2FilterFilterCriteriaTitleList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaTitleOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaTitleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaUpdatedAt {
}

export function dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaUpdatedAt): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaUpdatedAtToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaUpdatedAt): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaUpdatedAt | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaUpdatedAt | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // end_inclusive - computed: true, optional: false, required: false
  public get endInclusive() {
    return this.getNumberAttribute('end_inclusive');
  }

  // start_inclusive - computed: true, optional: false, required: false
  public get startInclusive() {
    return this.getNumberAttribute('start_inclusive');
  }
}

export class DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVendorSeverity {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVendorSeverityToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVendorSeverity): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVendorSeverityToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVendorSeverity): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerabilityId {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerabilityIdToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerabilityId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerabilityIdToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerabilityId): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerabilitySource {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerabilitySourceToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerabilitySource): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerabilitySourceToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerabilitySource): any {
  return dataAwsccInspectorv2FilterFilterCriteriaTitleToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesArchitecture {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesArchitectureToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesArchitecture): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesArchitectureToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesArchitecture): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpoch {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpochToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpoch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpochToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpoch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpochOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpoch | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpoch | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // lower_inclusive - computed: true, optional: false, required: false
  public get lowerInclusive() {
    return this.getNumberAttribute('lower_inclusive');
  }

  // upper_inclusive - computed: true, optional: false, required: false
  public get upperInclusive() {
    return this.getNumberAttribute('upper_inclusive');
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesFilePath {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesFilePathToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesFilePath): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesFilePathToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesFilePath): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesName {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesName): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesName): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesName | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesName | undefined) {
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
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesRelease {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesReleaseToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesRelease): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesReleaseToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesRelease): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLambdaLayerArn {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLambdaLayerArnToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLambdaLayerArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLambdaLayerArnToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLambdaLayerArn): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLayerHash {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLayerHashToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLayerHash): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLayerHashToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesSourceLayerHash): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesVersion {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesVersionToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesVersion): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToTerraform(struct);
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesVersionToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesVersion): any {
  return dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameToHclTerraform(struct);
}
export interface DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackages {
}

export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackages): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackages): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackages | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackages | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // architecture - computed: true, optional: false, required: false
  private _architecture = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "architecture");
  public get architecture() {
    return this._architecture;
  }

  // epoch - computed: true, optional: false, required: false
  private _epoch = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesEpochOutputReference(this, "epoch");
  public get epoch() {
    return this._epoch;
  }

  // file_path - computed: true, optional: false, required: false
  private _filePath = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "file_path");
  public get filePath() {
    return this._filePath;
  }

  // name - computed: true, optional: false, required: false
  private _name = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "name");
  public get name() {
    return this._name;
  }

  // release - computed: true, optional: false, required: false
  private _release = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "release");
  public get release() {
    return this._release;
  }

  // source_lambda_layer_arn - computed: true, optional: false, required: false
  private _sourceLambdaLayerArn = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "source_lambda_layer_arn");
  public get sourceLambdaLayerArn() {
    return this._sourceLambdaLayerArn;
  }

  // source_layer_hash - computed: true, optional: false, required: false
  private _sourceLayerHash = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "source_layer_hash");
  public get sourceLayerHash() {
    return this._sourceLayerHash;
  }

  // version - computed: true, optional: false, required: false
  private _version = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesNameOutputReference(this, "version");
  public get version() {
    return this._version;
  }
}

export class DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesOutputReference {
    return new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccInspectorv2FilterFilterCriteria {
}

export function dataAwsccInspectorv2FilterFilterCriteriaToTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccInspectorv2FilterFilterCriteriaToHclTerraform(struct?: DataAwsccInspectorv2FilterFilterCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccInspectorv2FilterFilterCriteriaOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccInspectorv2FilterFilterCriteria | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccInspectorv2FilterFilterCriteria | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // aws_account_id - computed: true, optional: false, required: false
  private _awsAccountId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "aws_account_id", false);
  public get awsAccountId() {
    return this._awsAccountId;
  }

  // code_vulnerability_detector_name - computed: true, optional: false, required: false
  private _codeVulnerabilityDetectorName = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "code_vulnerability_detector_name", false);
  public get codeVulnerabilityDetectorName() {
    return this._codeVulnerabilityDetectorName;
  }

  // code_vulnerability_detector_tags - computed: true, optional: false, required: false
  private _codeVulnerabilityDetectorTags = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "code_vulnerability_detector_tags", false);
  public get codeVulnerabilityDetectorTags() {
    return this._codeVulnerabilityDetectorTags;
  }

  // code_vulnerability_file_path - computed: true, optional: false, required: false
  private _codeVulnerabilityFilePath = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "code_vulnerability_file_path", false);
  public get codeVulnerabilityFilePath() {
    return this._codeVulnerabilityFilePath;
  }

  // component_id - computed: true, optional: false, required: false
  private _componentId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "component_id", false);
  public get componentId() {
    return this._componentId;
  }

  // component_type - computed: true, optional: false, required: false
  private _componentType = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "component_type", false);
  public get componentType() {
    return this._componentType;
  }

  // ec_2_instance_image_id - computed: true, optional: false, required: false
  private _ec2InstanceImageId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ec_2_instance_image_id", false);
  public get ec2InstanceImageId() {
    return this._ec2InstanceImageId;
  }

  // ec_2_instance_subnet_id - computed: true, optional: false, required: false
  private _ec2InstanceSubnetId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ec_2_instance_subnet_id", false);
  public get ec2InstanceSubnetId() {
    return this._ec2InstanceSubnetId;
  }

  // ec_2_instance_vpc_id - computed: true, optional: false, required: false
  private _ec2InstanceVpcId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ec_2_instance_vpc_id", false);
  public get ec2InstanceVpcId() {
    return this._ec2InstanceVpcId;
  }

  // ecr_image_architecture - computed: true, optional: false, required: false
  private _ecrImageArchitecture = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ecr_image_architecture", false);
  public get ecrImageArchitecture() {
    return this._ecrImageArchitecture;
  }

  // ecr_image_hash - computed: true, optional: false, required: false
  private _ecrImageHash = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ecr_image_hash", false);
  public get ecrImageHash() {
    return this._ecrImageHash;
  }

  // ecr_image_in_use_count - computed: true, optional: false, required: false
  private _ecrImageInUseCount = new DataAwsccInspectorv2FilterFilterCriteriaEpssScoreList(this, "ecr_image_in_use_count", false);
  public get ecrImageInUseCount() {
    return this._ecrImageInUseCount;
  }

  // ecr_image_pushed_at - computed: true, optional: false, required: false
  private _ecrImagePushedAt = new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList(this, "ecr_image_pushed_at", false);
  public get ecrImagePushedAt() {
    return this._ecrImagePushedAt;
  }

  // ecr_image_registry - computed: true, optional: false, required: false
  private _ecrImageRegistry = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ecr_image_registry", false);
  public get ecrImageRegistry() {
    return this._ecrImageRegistry;
  }

  // ecr_image_repository_name - computed: true, optional: false, required: false
  private _ecrImageRepositoryName = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ecr_image_repository_name", false);
  public get ecrImageRepositoryName() {
    return this._ecrImageRepositoryName;
  }

  // ecr_image_tags - computed: true, optional: false, required: false
  private _ecrImageTags = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "ecr_image_tags", false);
  public get ecrImageTags() {
    return this._ecrImageTags;
  }

  // epss_score - computed: true, optional: false, required: false
  private _epssScore = new DataAwsccInspectorv2FilterFilterCriteriaEpssScoreList(this, "epss_score", false);
  public get epssScore() {
    return this._epssScore;
  }

  // exploit_available - computed: true, optional: false, required: false
  private _exploitAvailable = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "exploit_available", false);
  public get exploitAvailable() {
    return this._exploitAvailable;
  }

  // finding_arn - computed: true, optional: false, required: false
  private _findingArn = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "finding_arn", false);
  public get findingArn() {
    return this._findingArn;
  }

  // finding_status - computed: true, optional: false, required: false
  private _findingStatus = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "finding_status", false);
  public get findingStatus() {
    return this._findingStatus;
  }

  // finding_type - computed: true, optional: false, required: false
  private _findingType = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "finding_type", false);
  public get findingType() {
    return this._findingType;
  }

  // first_observed_at - computed: true, optional: false, required: false
  private _firstObservedAt = new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList(this, "first_observed_at", false);
  public get firstObservedAt() {
    return this._firstObservedAt;
  }

  // fix_available - computed: true, optional: false, required: false
  private _fixAvailable = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "fix_available", false);
  public get fixAvailable() {
    return this._fixAvailable;
  }

  // inspector_score - computed: true, optional: false, required: false
  private _inspectorScore = new DataAwsccInspectorv2FilterFilterCriteriaEpssScoreList(this, "inspector_score", false);
  public get inspectorScore() {
    return this._inspectorScore;
  }

  // lambda_function_execution_role_arn - computed: true, optional: false, required: false
  private _lambdaFunctionExecutionRoleArn = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "lambda_function_execution_role_arn", false);
  public get lambdaFunctionExecutionRoleArn() {
    return this._lambdaFunctionExecutionRoleArn;
  }

  // lambda_function_last_modified_at - computed: true, optional: false, required: false
  private _lambdaFunctionLastModifiedAt = new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList(this, "lambda_function_last_modified_at", false);
  public get lambdaFunctionLastModifiedAt() {
    return this._lambdaFunctionLastModifiedAt;
  }

  // lambda_function_layers - computed: true, optional: false, required: false
  private _lambdaFunctionLayers = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "lambda_function_layers", false);
  public get lambdaFunctionLayers() {
    return this._lambdaFunctionLayers;
  }

  // lambda_function_name - computed: true, optional: false, required: false
  private _lambdaFunctionName = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "lambda_function_name", false);
  public get lambdaFunctionName() {
    return this._lambdaFunctionName;
  }

  // lambda_function_runtime - computed: true, optional: false, required: false
  private _lambdaFunctionRuntime = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "lambda_function_runtime", false);
  public get lambdaFunctionRuntime() {
    return this._lambdaFunctionRuntime;
  }

  // last_observed_at - computed: true, optional: false, required: false
  private _lastObservedAt = new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList(this, "last_observed_at", false);
  public get lastObservedAt() {
    return this._lastObservedAt;
  }

  // network_protocol - computed: true, optional: false, required: false
  private _networkProtocol = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "network_protocol", false);
  public get networkProtocol() {
    return this._networkProtocol;
  }

  // port_range - computed: true, optional: false, required: false
  private _portRange = new DataAwsccInspectorv2FilterFilterCriteriaPortRangeList(this, "port_range", false);
  public get portRange() {
    return this._portRange;
  }

  // related_vulnerabilities - computed: true, optional: false, required: false
  private _relatedVulnerabilities = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "related_vulnerabilities", false);
  public get relatedVulnerabilities() {
    return this._relatedVulnerabilities;
  }

  // resource_id - computed: true, optional: false, required: false
  private _resourceId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "resource_id", false);
  public get resourceId() {
    return this._resourceId;
  }

  // resource_tags - computed: true, optional: false, required: false
  private _resourceTags = new DataAwsccInspectorv2FilterFilterCriteriaResourceTagsList(this, "resource_tags", false);
  public get resourceTags() {
    return this._resourceTags;
  }

  // resource_type - computed: true, optional: false, required: false
  private _resourceType = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "resource_type", false);
  public get resourceType() {
    return this._resourceType;
  }

  // severity - computed: true, optional: false, required: false
  private _severity = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "severity", false);
  public get severity() {
    return this._severity;
  }

  // title - computed: true, optional: false, required: false
  private _title = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "title", false);
  public get title() {
    return this._title;
  }

  // updated_at - computed: true, optional: false, required: false
  private _updatedAt = new DataAwsccInspectorv2FilterFilterCriteriaUpdatedAtList(this, "updated_at", false);
  public get updatedAt() {
    return this._updatedAt;
  }

  // vendor_severity - computed: true, optional: false, required: false
  private _vendorSeverity = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "vendor_severity", false);
  public get vendorSeverity() {
    return this._vendorSeverity;
  }

  // vulnerability_id - computed: true, optional: false, required: false
  private _vulnerabilityId = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "vulnerability_id", false);
  public get vulnerabilityId() {
    return this._vulnerabilityId;
  }

  // vulnerability_source - computed: true, optional: false, required: false
  private _vulnerabilitySource = new DataAwsccInspectorv2FilterFilterCriteriaTitleList(this, "vulnerability_source", false);
  public get vulnerabilitySource() {
    return this._vulnerabilitySource;
  }

  // vulnerable_packages - computed: true, optional: false, required: false
  private _vulnerablePackages = new DataAwsccInspectorv2FilterFilterCriteriaVulnerablePackagesList(this, "vulnerable_packages", false);
  public get vulnerablePackages() {
    return this._vulnerablePackages;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/inspectorv2_filter awscc_inspectorv2_filter}
*/
export class DataAwsccInspectorv2Filter extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_inspectorv2_filter";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccInspectorv2Filter resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccInspectorv2Filter to import
  * @param importFromId The id of the existing DataAwsccInspectorv2Filter that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/inspectorv2_filter#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccInspectorv2Filter to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_inspectorv2_filter", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/inspectorv2_filter awscc_inspectorv2_filter} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccInspectorv2FilterConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccInspectorv2FilterConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_inspectorv2_filter',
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

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // description - computed: true, optional: false, required: false
  public get description() {
    return this.getStringAttribute('description');
  }

  // filter_action - computed: true, optional: false, required: false
  public get filterAction() {
    return this.getStringAttribute('filter_action');
  }

  // filter_criteria - computed: true, optional: false, required: false
  private _filterCriteria = new DataAwsccInspectorv2FilterFilterCriteriaOutputReference(this, "filter_criteria");
  public get filterCriteria() {
    return this._filterCriteria;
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

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new cdktn.StringMap(this, "tags");
  public get tags() {
    return this._tags;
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
