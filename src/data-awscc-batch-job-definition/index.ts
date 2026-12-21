/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/batch_job_definition
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccBatchJobDefinitionConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/batch_job_definition#id DataAwsccBatchJobDefinition#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStruct {
}

export function dataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructToTerraform(struct?: DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStruct): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructToHclTerraform(struct?: DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStruct): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStruct | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStruct | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // consumable_resource - computed: true, optional: false, required: false
  public get consumableResource() {
    return this.getStringAttribute('consumable_resource');
  }

  // quantity - computed: true, optional: false, required: false
  public get quantity() {
    return this.getNumberAttribute('quantity');
  }
}

export class DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructOutputReference {
    return new DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionConsumableResourceProperties {
}

export function dataAwsccBatchJobDefinitionConsumableResourcePropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionConsumableResourceProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionConsumableResourcePropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionConsumableResourceProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionConsumableResourcePropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionConsumableResourceProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionConsumableResourceProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // consumable_resource_list - computed: true, optional: false, required: false
  private _consumableResourceList = new DataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructList(this, "consumable_resource_list", false);
  public get consumableResourceList() {
    return this._consumableResourceList;
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesEnvironment {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesEnvironment | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesEnvironment | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorage {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorage): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorage): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorage | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorage | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // size_in_gi_b - computed: true, optional: false, required: false
  public get sizeInGiB() {
    return this.getNumberAttribute('size_in_gi_b');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfiguration {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // platform_version - computed: true, optional: false, required: false
  public get platformVersion() {
    return this.getStringAttribute('platform_version');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevices {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevices): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevices): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevices | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevices | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // container_path - computed: true, optional: false, required: false
  public get containerPath() {
    return this.getStringAttribute('container_path');
  }

  // host_path - computed: true, optional: false, required: false
  public get hostPath() {
    return this.getStringAttribute('host_path');
  }

  // permissions - computed: true, optional: false, required: false
  public get permissions() {
    return this.getListAttribute('permissions');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfs {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfs | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfs | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // container_path - computed: true, optional: false, required: false
  public get containerPath() {
    return this.getStringAttribute('container_path');
  }

  // mount_options - computed: true, optional: false, required: false
  public get mountOptions() {
    return this.getListAttribute('mount_options');
  }

  // size - computed: true, optional: false, required: false
  public get size() {
    return this.getNumberAttribute('size');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesLinuxParameters {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesLinuxParameters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesLinuxParameters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // devices - computed: true, optional: false, required: false
  private _devices = new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesList(this, "devices", false);
  public get devices() {
    return this._devices;
  }

  // init_process_enabled - computed: true, optional: false, required: false
  public get initProcessEnabled() {
    return this.getBooleanAttribute('init_process_enabled');
  }

  // max_swap - computed: true, optional: false, required: false
  public get maxSwap() {
    return this.getNumberAttribute('max_swap');
  }

  // shared_memory_size - computed: true, optional: false, required: false
  public get sharedMemorySize() {
    return this.getNumberAttribute('shared_memory_size');
  }

  // swappiness - computed: true, optional: false, required: false
  public get swappiness() {
    return this.getNumberAttribute('swappiness');
  }

  // tmpfs - computed: true, optional: false, required: false
  private _tmpfs = new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsList(this, "tmpfs", false);
  public get tmpfs() {
    return this._tmpfs;
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationSecretOptions {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationSecretOptionsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationSecretOptionsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesLogConfiguration {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLogConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesLogConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesLogConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesLogConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_driver - computed: true, optional: false, required: false
  public get logDriver() {
    return this.getStringAttribute('log_driver');
  }

  // options - computed: true, optional: false, required: false
  private _options = new cdktn.StringMap(this, "options");
  public get options() {
    return this._options;
  }

  // secret_options - computed: true, optional: false, required: false
  private _secretOptions = new DataAwsccBatchJobDefinitionContainerPropertiesSecretsList(this, "secret_options", false);
  public get secretOptions() {
    return this._secretOptions;
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesMountPoints {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesMountPoints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesMountPoints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesMountPointsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesMountPoints | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesMountPoints | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // container_path - computed: true, optional: false, required: false
  public get containerPath() {
    return this.getStringAttribute('container_path');
  }

  // read_only - computed: true, optional: false, required: false
  public get readOnly() {
    return this.getBooleanAttribute('read_only');
  }

  // source_volume - computed: true, optional: false, required: false
  public get sourceVolume() {
    return this.getStringAttribute('source_volume');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesMountPointsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesMountPointsOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesMountPointsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfiguration {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // assign_public_ip - computed: true, optional: false, required: false
  public get assignPublicIp() {
    return this.getStringAttribute('assign_public_ip');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentials {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentials | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentials | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credentials_parameter - computed: true, optional: false, required: false
  public get credentialsParameter() {
    return this.getStringAttribute('credentials_parameter');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirements {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirements): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirements): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirements | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirements | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatform {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatform): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatform): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatform | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatform | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cpu_architecture - computed: true, optional: false, required: false
  public get cpuArchitecture() {
    return this.getStringAttribute('cpu_architecture');
  }

  // operating_system_family - computed: true, optional: false, required: false
  public get operatingSystemFamily() {
    return this.getStringAttribute('operating_system_family');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesSecrets {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesSecrets): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesSecrets): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesSecretsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesSecrets | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesSecrets | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // value_from - computed: true, optional: false, required: false
  public get valueFrom() {
    return this.getStringAttribute('value_from');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesSecretsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesSecretsOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesSecretsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesUlimits {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesUlimits): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesUlimits): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesUlimitsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesUlimits | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesUlimits | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // hard_limit - computed: true, optional: false, required: false
  public get hardLimit() {
    return this.getNumberAttribute('hard_limit');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // soft_limit - computed: true, optional: false, required: false
  public get softLimit() {
    return this.getNumberAttribute('soft_limit');
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesUlimitsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesUlimitsOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesUlimitsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_point_id - computed: true, optional: false, required: false
  public get accessPointId() {
    return this.getStringAttribute('access_point_id');
  }

  // iam - computed: true, optional: false, required: false
  public get iam() {
    return this.getStringAttribute('iam');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_config - computed: true, optional: false, required: false
  private _authorizationConfig = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigOutputReference(this, "authorization_config");
  public get authorizationConfig() {
    return this._authorizationConfig;
  }

  // file_system_id - computed: true, optional: false, required: false
  public get fileSystemId() {
    return this.getStringAttribute('file_system_id');
  }

  // root_directory - computed: true, optional: false, required: false
  public get rootDirectory() {
    return this.getStringAttribute('root_directory');
  }

  // transit_encryption - computed: true, optional: false, required: false
  public get transitEncryption() {
    return this.getStringAttribute('transit_encryption');
  }

  // transit_encryption_port - computed: true, optional: false, required: false
  public get transitEncryptionPort() {
    return this.getNumberAttribute('transit_encryption_port');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesVolumesHost {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesHost): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesHost): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesHostOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesVolumesHost | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesVolumesHost | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // source_path - computed: true, optional: false, required: false
  public get sourcePath() {
    return this.getStringAttribute('source_path');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_point_arn - computed: true, optional: false, required: false
  public get accessPointArn() {
    return this.getStringAttribute('access_point_arn');
  }

  // file_system_arn - computed: true, optional: false, required: false
  public get fileSystemArn() {
    return this.getStringAttribute('file_system_arn');
  }

  // root_directory - computed: true, optional: false, required: false
  public get rootDirectory() {
    return this.getStringAttribute('root_directory');
  }

  // transit_encryption_port - computed: true, optional: false, required: false
  public get transitEncryptionPort() {
    return this.getNumberAttribute('transit_encryption_port');
  }
}
export interface DataAwsccBatchJobDefinitionContainerPropertiesVolumes {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerPropertiesVolumes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionContainerPropertiesVolumes | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerPropertiesVolumes | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // efs_volume_configuration - computed: true, optional: false, required: false
  private _efsVolumeConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationOutputReference(this, "efs_volume_configuration");
  public get efsVolumeConfiguration() {
    return this._efsVolumeConfiguration;
  }

  // host - computed: true, optional: false, required: false
  private _host = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesHostOutputReference(this, "host");
  public get host() {
    return this._host;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // s3_files_volume_configuration - computed: true, optional: false, required: false
  private _s3FilesVolumeConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationOutputReference(this, "s3_files_volume_configuration");
  public get s3FilesVolumeConfiguration() {
    return this._s3FilesVolumeConfiguration;
  }
}

export class DataAwsccBatchJobDefinitionContainerPropertiesVolumesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionContainerPropertiesVolumesOutputReference {
    return new DataAwsccBatchJobDefinitionContainerPropertiesVolumesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionContainerProperties {
}

export function dataAwsccBatchJobDefinitionContainerPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionContainerProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionContainerPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionContainerProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionContainerPropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionContainerProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionContainerProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // command - computed: true, optional: false, required: false
  public get command() {
    return this.getListAttribute('command');
  }

  // enable_execute_command - computed: true, optional: false, required: false
  public get enableExecuteCommand() {
    return this.getBooleanAttribute('enable_execute_command');
  }

  // environment - computed: true, optional: false, required: false
  private _environment = new DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentList(this, "environment", false);
  public get environment() {
    return this._environment;
  }

  // ephemeral_storage - computed: true, optional: false, required: false
  private _ephemeralStorage = new DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageOutputReference(this, "ephemeral_storage");
  public get ephemeralStorage() {
    return this._ephemeralStorage;
  }

  // execution_role_arn - computed: true, optional: false, required: false
  public get executionRoleArn() {
    return this.getStringAttribute('execution_role_arn');
  }

  // fargate_platform_configuration - computed: true, optional: false, required: false
  private _fargatePlatformConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesFargatePlatformConfigurationOutputReference(this, "fargate_platform_configuration");
  public get fargatePlatformConfiguration() {
    return this._fargatePlatformConfiguration;
  }

  // image - computed: true, optional: false, required: false
  public get image() {
    return this.getStringAttribute('image');
  }

  // job_role_arn - computed: true, optional: false, required: false
  public get jobRoleArn() {
    return this.getStringAttribute('job_role_arn');
  }

  // linux_parameters - computed: true, optional: false, required: false
  private _linuxParameters = new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersOutputReference(this, "linux_parameters");
  public get linuxParameters() {
    return this._linuxParameters;
  }

  // log_configuration - computed: true, optional: false, required: false
  private _logConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationOutputReference(this, "log_configuration");
  public get logConfiguration() {
    return this._logConfiguration;
  }

  // memory - computed: true, optional: false, required: false
  public get memory() {
    return this.getNumberAttribute('memory');
  }

  // mount_points - computed: true, optional: false, required: false
  private _mountPoints = new DataAwsccBatchJobDefinitionContainerPropertiesMountPointsList(this, "mount_points", false);
  public get mountPoints() {
    return this._mountPoints;
  }

  // network_configuration - computed: true, optional: false, required: false
  private _networkConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationOutputReference(this, "network_configuration");
  public get networkConfiguration() {
    return this._networkConfiguration;
  }

  // privileged - computed: true, optional: false, required: false
  public get privileged() {
    return this.getBooleanAttribute('privileged');
  }

  // readonly_root_filesystem - computed: true, optional: false, required: false
  public get readonlyRootFilesystem() {
    return this.getBooleanAttribute('readonly_root_filesystem');
  }

  // repository_credentials - computed: true, optional: false, required: false
  private _repositoryCredentials = new DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsOutputReference(this, "repository_credentials");
  public get repositoryCredentials() {
    return this._repositoryCredentials;
  }

  // resource_requirements - computed: true, optional: false, required: false
  private _resourceRequirements = new DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsList(this, "resource_requirements", false);
  public get resourceRequirements() {
    return this._resourceRequirements;
  }

  // runtime_platform - computed: true, optional: false, required: false
  private _runtimePlatform = new DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformOutputReference(this, "runtime_platform");
  public get runtimePlatform() {
    return this._runtimePlatform;
  }

  // secrets - computed: true, optional: false, required: false
  private _secrets = new DataAwsccBatchJobDefinitionContainerPropertiesSecretsList(this, "secrets", false);
  public get secrets() {
    return this._secrets;
  }

  // ulimits - computed: true, optional: false, required: false
  private _ulimits = new DataAwsccBatchJobDefinitionContainerPropertiesUlimitsList(this, "ulimits", false);
  public get ulimits() {
    return this._ulimits;
  }

  // user - computed: true, optional: false, required: false
  public get user() {
    return this.getStringAttribute('user');
  }

  // vcpus - computed: true, optional: false, required: false
  public get vcpus() {
    return this.getNumberAttribute('vcpus');
  }

  // volumes - computed: true, optional: false, required: false
  private _volumes = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesList(this, "volumes", false);
  public get volumes() {
    return this._volumes;
  }
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOn {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOn): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOn): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOn | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOn | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // condition - computed: true, optional: false, required: false
  public get condition() {
    return this.getStringAttribute('condition');
  }

  // container_name - computed: true, optional: false, required: false
  public get containerName() {
    return this.getStringAttribute('container_name');
  }
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnOutputReference {
    return new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersEnvironment {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersEnvironmentToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersEnvironmentToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfiguration {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // options - computed: true, optional: false, required: false
  private _options = new cdktn.StringMap(this, "options");
  public get options() {
    return this._options;
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersDevices {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersDevicesToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersDevicesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParameters {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParametersToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptionsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptionsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfiguration {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersMountPoints {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersMountPointsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersMountPointsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersRepositoryCredentials {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersRepositoryCredentialsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersRepositoryCredentialsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersResourceRequirements {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersResourceRequirementsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersResourceRequirementsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersSecrets {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersUlimits {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersUlimitsToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersUlimitsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainers {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainers | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // command - computed: true, optional: false, required: false
  public get command() {
    return this.getListAttribute('command');
  }

  // depends_on - computed: true, optional: false, required: false
  private _dependsOn = new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnList(this, "depends_on", false);
  public get dependsOn() {
    return this._dependsOn;
  }

  // environment - computed: true, optional: false, required: false
  private _environment = new DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentList(this, "environment", false);
  public get environment() {
    return this._environment;
  }

  // essential - computed: true, optional: false, required: false
  public get essential() {
    return this.getBooleanAttribute('essential');
  }

  // firelens_configuration - computed: true, optional: false, required: false
  private _firelensConfiguration = new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationOutputReference(this, "firelens_configuration");
  public get firelensConfiguration() {
    return this._firelensConfiguration;
  }

  // image - computed: true, optional: false, required: false
  public get image() {
    return this.getStringAttribute('image');
  }

  // linux_parameters - computed: true, optional: false, required: false
  private _linuxParameters = new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersOutputReference(this, "linux_parameters");
  public get linuxParameters() {
    return this._linuxParameters;
  }

  // log_configuration - computed: true, optional: false, required: false
  private _logConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationOutputReference(this, "log_configuration");
  public get logConfiguration() {
    return this._logConfiguration;
  }

  // mount_points - computed: true, optional: false, required: false
  private _mountPoints = new DataAwsccBatchJobDefinitionContainerPropertiesMountPointsList(this, "mount_points", false);
  public get mountPoints() {
    return this._mountPoints;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // privileged - computed: true, optional: false, required: false
  public get privileged() {
    return this.getBooleanAttribute('privileged');
  }

  // readonly_root_filesystem - computed: true, optional: false, required: false
  public get readonlyRootFilesystem() {
    return this.getBooleanAttribute('readonly_root_filesystem');
  }

  // repository_credentials - computed: true, optional: false, required: false
  private _repositoryCredentials = new DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsOutputReference(this, "repository_credentials");
  public get repositoryCredentials() {
    return this._repositoryCredentials;
  }

  // resource_requirements - computed: true, optional: false, required: false
  private _resourceRequirements = new DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsList(this, "resource_requirements", false);
  public get resourceRequirements() {
    return this._resourceRequirements;
  }

  // secrets - computed: true, optional: false, required: false
  private _secrets = new DataAwsccBatchJobDefinitionContainerPropertiesSecretsList(this, "secrets", false);
  public get secrets() {
    return this._secrets;
  }

  // start_timeout - computed: true, optional: false, required: false
  public get startTimeout() {
    return this.getNumberAttribute('start_timeout');
  }

  // stop_timeout - computed: true, optional: false, required: false
  public get stopTimeout() {
    return this.getNumberAttribute('stop_timeout');
  }

  // ulimits - computed: true, optional: false, required: false
  private _ulimits = new DataAwsccBatchJobDefinitionContainerPropertiesUlimitsList(this, "ulimits", false);
  public get ulimits() {
    return this._ulimits;
  }

  // user - computed: true, optional: false, required: false
  public get user() {
    return this.getStringAttribute('user');
  }
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersOutputReference {
    return new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesEphemeralStorage {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesEphemeralStorageToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesEphemeralStorage): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesEphemeralStorageToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesEphemeralStorage): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesNetworkConfiguration {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesNetworkConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesNetworkConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesNetworkConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesNetworkConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesRuntimePlatform {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesRuntimePlatformToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesRuntimePlatform): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesRuntimePlatformToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesRuntimePlatform): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesHost {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesHostToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesHostToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumes {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEcsPropertiesTaskProperties {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsPropertiesTaskProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEcsPropertiesTaskProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEcsPropertiesTaskProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // containers - computed: true, optional: false, required: false
  private _containers = new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersList(this, "containers", false);
  public get containers() {
    return this._containers;
  }

  // enable_execute_command - computed: true, optional: false, required: false
  public get enableExecuteCommand() {
    return this.getBooleanAttribute('enable_execute_command');
  }

  // ephemeral_storage - computed: true, optional: false, required: false
  private _ephemeralStorage = new DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageOutputReference(this, "ephemeral_storage");
  public get ephemeralStorage() {
    return this._ephemeralStorage;
  }

  // execution_role_arn - computed: true, optional: false, required: false
  public get executionRoleArn() {
    return this.getStringAttribute('execution_role_arn');
  }

  // ipc_mode - computed: true, optional: false, required: false
  public get ipcMode() {
    return this.getStringAttribute('ipc_mode');
  }

  // network_configuration - computed: true, optional: false, required: false
  private _networkConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesNetworkConfigurationOutputReference(this, "network_configuration");
  public get networkConfiguration() {
    return this._networkConfiguration;
  }

  // network_mode - computed: true, optional: false, required: false
  public get networkMode() {
    return this.getStringAttribute('network_mode');
  }

  // pid_mode - computed: true, optional: false, required: false
  public get pidMode() {
    return this.getStringAttribute('pid_mode');
  }

  // platform_version - computed: true, optional: false, required: false
  public get platformVersion() {
    return this.getStringAttribute('platform_version');
  }

  // runtime_platform - computed: true, optional: false, required: false
  private _runtimePlatform = new DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformOutputReference(this, "runtime_platform");
  public get runtimePlatform() {
    return this._runtimePlatform;
  }

  // task_role_arn - computed: true, optional: false, required: false
  public get taskRoleArn() {
    return this.getStringAttribute('task_role_arn');
  }

  // volumes - computed: true, optional: false, required: false
  private _volumes = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesList(this, "volumes", false);
  public get volumes() {
    return this._volumes;
  }
}

export class DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesOutputReference {
    return new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEcsProperties {
}

export function dataAwsccBatchJobDefinitionEcsPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionEcsProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEcsPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEcsProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEcsPropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEcsProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEcsProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // task_properties - computed: true, optional: false, required: false
  private _taskProperties = new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesList(this, "task_properties", false);
  public get taskProperties() {
    return this._taskProperties;
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersEnv {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersEnvToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersEnvToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResources {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResources): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResources): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResources | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResources | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // limits - computed: true, optional: false, required: false
  private _limits = new cdktn.StringMap(this, "limits");
  public get limits() {
    return this._limits;
  }

  // requests - computed: true, optional: false, required: false
  private _requests = new cdktn.StringMap(this, "requests");
  public get requests() {
    return this._requests;
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilities {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilities): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilities): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilities | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilities | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // add - computed: true, optional: false, required: false
  public get add() {
    return this.getListAttribute('add');
  }

  // drop - computed: true, optional: false, required: false
  public get drop() {
    return this.getListAttribute('drop');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContext {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContext): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContext): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContext | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContext | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // allow_privilege_escalation - computed: true, optional: false, required: false
  public get allowPrivilegeEscalation() {
    return this.getBooleanAttribute('allow_privilege_escalation');
  }

  // capabilities - computed: true, optional: false, required: false
  private _capabilities = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesOutputReference(this, "capabilities");
  public get capabilities() {
    return this._capabilities;
  }

  // privileged - computed: true, optional: false, required: false
  public get privileged() {
    return this.getBooleanAttribute('privileged');
  }

  // read_only_root_filesystem - computed: true, optional: false, required: false
  public get readOnlyRootFilesystem() {
    return this.getBooleanAttribute('read_only_root_filesystem');
  }

  // run_as_group - computed: true, optional: false, required: false
  public get runAsGroup() {
    return this.getNumberAttribute('run_as_group');
  }

  // run_as_non_root - computed: true, optional: false, required: false
  public get runAsNonRoot() {
    return this.getBooleanAttribute('run_as_non_root');
  }

  // run_as_user - computed: true, optional: false, required: false
  public get runAsUser() {
    return this.getNumberAttribute('run_as_user');
  }

  // seccomp_profile - computed: true, optional: false, required: false
  private _seccompProfile = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileOutputReference(this, "seccomp_profile");
  public get seccompProfile() {
    return this._seccompProfile;
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMounts {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMounts): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMounts): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMounts | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMounts | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // mount_path - computed: true, optional: false, required: false
  public get mountPath() {
    return this.getStringAttribute('mount_path');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // read_only - computed: true, optional: false, required: false
  public get readOnly() {
    return this.getBooleanAttribute('read_only');
  }

  // sub_path - computed: true, optional: false, required: false
  public get subPath() {
    return this.getStringAttribute('sub_path');
  }
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsOutputReference {
    return new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainers {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainers | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // args - computed: true, optional: false, required: false
  public get args() {
    return this.getListAttribute('args');
  }

  // command - computed: true, optional: false, required: false
  public get command() {
    return this.getListAttribute('command');
  }

  // env - computed: true, optional: false, required: false
  private _env = new DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentList(this, "env", false);
  public get env() {
    return this._env;
  }

  // image - computed: true, optional: false, required: false
  public get image() {
    return this.getStringAttribute('image');
  }

  // image_pull_policy - computed: true, optional: false, required: false
  public get imagePullPolicy() {
    return this.getStringAttribute('image_pull_policy');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // resources - computed: true, optional: false, required: false
  private _resources = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesOutputReference(this, "resources");
  public get resources() {
    return this._resources;
  }

  // security_context - computed: true, optional: false, required: false
  private _securityContext = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextOutputReference(this, "security_context");
  public get securityContext() {
    return this._securityContext;
  }

  // volume_mounts - computed: true, optional: false, required: false
  private _volumeMounts = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsList(this, "volume_mounts", false);
  public get volumeMounts() {
    return this._volumeMounts;
  }
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersOutputReference {
    return new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecrets {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecrets): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecrets): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecrets | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecrets | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsOutputReference {
    return new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersEnv {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersEnvToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersEnvToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersResources {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersResourcesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersResourcesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextCapabilitiesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextCapabilitiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContext {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersVolumeMounts {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersVolumeMountsToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersVolumeMountsToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainers {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesInitContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadata {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // annotations - computed: true, optional: false, required: false
  private _annotations = new cdktn.StringMap(this, "annotations");
  public get annotations() {
    return this._annotations;
  }

  // labels - computed: true, optional: false, required: false
  private _labels = new cdktn.StringMap(this, "labels");
  public get labels() {
    return this._labels;
  }

  // namespace - computed: true, optional: false, required: false
  public get namespace() {
    return this.getStringAttribute('namespace');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfile | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfile | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // localhost_profile - computed: true, optional: false, required: false
  public get localhostProfile() {
    return this.getStringAttribute('localhost_profile');
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContext {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContext): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContext): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContext | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContext | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // fs_group - computed: true, optional: false, required: false
  public get fsGroup() {
    return this.getNumberAttribute('fs_group');
  }

  // run_as_group - computed: true, optional: false, required: false
  public get runAsGroup() {
    return this.getNumberAttribute('run_as_group');
  }

  // run_as_non_root - computed: true, optional: false, required: false
  public get runAsNonRoot() {
    return this.getBooleanAttribute('run_as_non_root');
  }

  // run_as_user - computed: true, optional: false, required: false
  public get runAsUser() {
    return this.getNumberAttribute('run_as_user');
  }

  // seccomp_profile - computed: true, optional: false, required: false
  private _seccompProfile = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileOutputReference(this, "seccomp_profile");
  public get seccompProfile() {
    return this._seccompProfile;
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDir {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDir): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDir): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDir | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDir | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // medium - computed: true, optional: false, required: false
  public get medium() {
    return this.getStringAttribute('medium');
  }

  // size_limit - computed: true, optional: false, required: false
  public get sizeLimit() {
    return this.getStringAttribute('size_limit');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPath {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPath): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPath): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPath | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPath | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // path - computed: true, optional: false, required: false
  public get path() {
    return this.getStringAttribute('path');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaim {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaim): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaim): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaim | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaim | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // claim_name - computed: true, optional: false, required: false
  public get claimName() {
    return this.getStringAttribute('claim_name');
  }

  // read_only - computed: true, optional: false, required: false
  public get readOnly() {
    return this.getBooleanAttribute('read_only');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecret {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // optional - computed: true, optional: false, required: false
  public get optional() {
    return this.getBooleanAttribute('optional');
  }

  // secret_name - computed: true, optional: false, required: false
  public get secretName() {
    return this.getStringAttribute('secret_name');
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumes {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumes | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumes | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // empty_dir - computed: true, optional: false, required: false
  private _emptyDir = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirOutputReference(this, "empty_dir");
  public get emptyDir() {
    return this._emptyDir;
  }

  // host_path - computed: true, optional: false, required: false
  private _hostPath = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathOutputReference(this, "host_path");
  public get hostPath() {
    return this._hostPath;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // persistent_volume_claim - computed: true, optional: false, required: false
  private _persistentVolumeClaim = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimOutputReference(this, "persistent_volume_claim");
  public get persistentVolumeClaim() {
    return this._persistentVolumeClaim;
  }

  // secret - computed: true, optional: false, required: false
  private _secret = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretOutputReference(this, "secret");
  public get secret() {
    return this._secret;
  }
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesOutputReference {
    return new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionEksPropertiesPodProperties {
}

export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksPropertiesPodProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksPropertiesPodProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksPropertiesPodProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // containers - computed: true, optional: false, required: false
  private _containers = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersList(this, "containers", false);
  public get containers() {
    return this._containers;
  }

  // dns_policy - computed: true, optional: false, required: false
  public get dnsPolicy() {
    return this.getStringAttribute('dns_policy');
  }

  // host_network - computed: true, optional: false, required: false
  public get hostNetwork() {
    return this.getBooleanAttribute('host_network');
  }

  // image_pull_secrets - computed: true, optional: false, required: false
  private _imagePullSecrets = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsList(this, "image_pull_secrets", false);
  public get imagePullSecrets() {
    return this._imagePullSecrets;
  }

  // init_containers - computed: true, optional: false, required: false
  private _initContainers = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersList(this, "init_containers", false);
  public get initContainers() {
    return this._initContainers;
  }

  // metadata - computed: true, optional: false, required: false
  private _metadata = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataOutputReference(this, "metadata");
  public get metadata() {
    return this._metadata;
  }

  // security_context - computed: true, optional: false, required: false
  private _securityContext = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextOutputReference(this, "security_context");
  public get securityContext() {
    return this._securityContext;
  }

  // service_account_name - computed: true, optional: false, required: false
  public get serviceAccountName() {
    return this.getStringAttribute('service_account_name');
  }

  // share_process_namespace - computed: true, optional: false, required: false
  public get shareProcessNamespace() {
    return this.getBooleanAttribute('share_process_namespace');
  }

  // volumes - computed: true, optional: false, required: false
  private _volumes = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesList(this, "volumes", false);
  public get volumes() {
    return this._volumes;
  }
}
export interface DataAwsccBatchJobDefinitionEksProperties {
}

export function dataAwsccBatchJobDefinitionEksPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionEksProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionEksPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionEksProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionEksPropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionEksProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionEksProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // pod_properties - computed: true, optional: false, required: false
  private _podProperties = new DataAwsccBatchJobDefinitionEksPropertiesPodPropertiesOutputReference(this, "pod_properties");
  public get podProperties() {
    return this._podProperties;
  }
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesConsumableResourceListStruct {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesConsumableResourceListStructToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesConsumableResourceListStruct): any {
  return dataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesConsumableResourceListStructToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesConsumableResourceListStruct): any {
  return dataAwsccBatchJobDefinitionConsumableResourcePropertiesConsumableResourceListStructToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourceProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourceProperties): any {
  return dataAwsccBatchJobDefinitionConsumableResourcePropertiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourcePropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesConsumableResourceProperties): any {
  return dataAwsccBatchJobDefinitionConsumableResourcePropertiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEnvironment {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEnvironmentToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEnvironmentToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEphemeralStorage {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEphemeralStorageToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEphemeralStorage): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEphemeralStorageToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerEphemeralStorage): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersDevices {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersDevicesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersDevicesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersTmpfs {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersTmpfsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersTmpfsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParameters {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParametersToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationSecretOptions {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationSecretOptionsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationSecretOptionsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerMountPoints {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerMountPointsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerMountPointsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRepositoryCredentials {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRepositoryCredentialsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRepositoryCredentialsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerResourceRequirements {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerResourceRequirementsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerResourceRequirementsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRuntimePlatform {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRuntimePlatformToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRuntimePlatform): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRuntimePlatformToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerRuntimePlatform): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerSecrets {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerUlimits {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerUlimitsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerUlimitsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationAuthorizationConfig {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesHost {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesHostToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesHostToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesS3FilesVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesS3FilesVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesS3FilesVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumes {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainer {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainer): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainer): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainer | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainer | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // command - computed: true, optional: false, required: false
  public get command() {
    return this.getListAttribute('command');
  }

  // enable_execute_command - computed: true, optional: false, required: false
  public get enableExecuteCommand() {
    return this.getBooleanAttribute('enable_execute_command');
  }

  // environment - computed: true, optional: false, required: false
  private _environment = new DataAwsccBatchJobDefinitionContainerPropertiesEnvironmentList(this, "environment", false);
  public get environment() {
    return this._environment;
  }

  // ephemeral_storage - computed: true, optional: false, required: false
  private _ephemeralStorage = new DataAwsccBatchJobDefinitionContainerPropertiesEphemeralStorageOutputReference(this, "ephemeral_storage");
  public get ephemeralStorage() {
    return this._ephemeralStorage;
  }

  // execution_role_arn - computed: true, optional: false, required: false
  public get executionRoleArn() {
    return this.getStringAttribute('execution_role_arn');
  }

  // image - computed: true, optional: false, required: false
  public get image() {
    return this.getStringAttribute('image');
  }

  // instance_type - computed: true, optional: false, required: false
  public get instanceType() {
    return this.getStringAttribute('instance_type');
  }

  // job_role_arn - computed: true, optional: false, required: false
  public get jobRoleArn() {
    return this.getStringAttribute('job_role_arn');
  }

  // linux_parameters - computed: true, optional: false, required: false
  private _linuxParameters = new DataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersOutputReference(this, "linux_parameters");
  public get linuxParameters() {
    return this._linuxParameters;
  }

  // log_configuration - computed: true, optional: false, required: false
  private _logConfiguration = new DataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationOutputReference(this, "log_configuration");
  public get logConfiguration() {
    return this._logConfiguration;
  }

  // memory - computed: true, optional: false, required: false
  public get memory() {
    return this.getNumberAttribute('memory');
  }

  // mount_points - computed: true, optional: false, required: false
  private _mountPoints = new DataAwsccBatchJobDefinitionContainerPropertiesMountPointsList(this, "mount_points", false);
  public get mountPoints() {
    return this._mountPoints;
  }

  // privileged - computed: true, optional: false, required: false
  public get privileged() {
    return this.getBooleanAttribute('privileged');
  }

  // readonly_root_filesystem - computed: true, optional: false, required: false
  public get readonlyRootFilesystem() {
    return this.getBooleanAttribute('readonly_root_filesystem');
  }

  // repository_credentials - computed: true, optional: false, required: false
  private _repositoryCredentials = new DataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsOutputReference(this, "repository_credentials");
  public get repositoryCredentials() {
    return this._repositoryCredentials;
  }

  // resource_requirements - computed: true, optional: false, required: false
  private _resourceRequirements = new DataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsList(this, "resource_requirements", false);
  public get resourceRequirements() {
    return this._resourceRequirements;
  }

  // runtime_platform - computed: true, optional: false, required: false
  private _runtimePlatform = new DataAwsccBatchJobDefinitionContainerPropertiesRuntimePlatformOutputReference(this, "runtime_platform");
  public get runtimePlatform() {
    return this._runtimePlatform;
  }

  // secrets - computed: true, optional: false, required: false
  private _secrets = new DataAwsccBatchJobDefinitionContainerPropertiesSecretsList(this, "secrets", false);
  public get secrets() {
    return this._secrets;
  }

  // ulimits - computed: true, optional: false, required: false
  private _ulimits = new DataAwsccBatchJobDefinitionContainerPropertiesUlimitsList(this, "ulimits", false);
  public get ulimits() {
    return this._ulimits;
  }

  // user - computed: true, optional: false, required: false
  public get user() {
    return this.getStringAttribute('user');
  }

  // vcpus - computed: true, optional: false, required: false
  public get vcpus() {
    return this.getNumberAttribute('vcpus');
  }

  // volumes - computed: true, optional: false, required: false
  private _volumes = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesList(this, "volumes", false);
  public get volumes() {
    return this._volumes;
  }
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersDependsOn {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersDependsOnToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersDependsOn): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersDependsOnToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersDependsOn): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersDependsOnToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersEnvironment {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersEnvironmentToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersEnvironmentToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersEnvironment): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersFirelensConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersFirelensConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersFirelensConfiguration): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersFirelensConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersFirelensConfiguration): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersFirelensConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersDevices {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersDevicesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersDevicesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersDevices): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersDevicesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersTmpfs): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersTmpfsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParameters {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParametersToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLinuxParameters): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLinuxParametersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptionsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptionsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationSecretOptions): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersLogConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesLogConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersMountPoints {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersMountPointsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersMountPointsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersMountPoints): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesMountPointsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersRepositoryCredentials {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersRepositoryCredentialsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersRepositoryCredentialsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersRepositoryCredentials): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesRepositoryCredentialsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersResourceRequirements {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersResourceRequirementsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersResourceRequirementsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersResourceRequirements): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesResourceRequirementsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersSecrets {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersSecrets): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersUlimits {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersUlimitsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersUlimitsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersUlimits): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesUlimitsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainers {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainers): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesContainers): any {
  return dataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationAuthorizationConfig): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationAuthorizationConfigToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesEfsVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesEfsVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesHost {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesHostToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesHostToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesHost): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesHostToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesS3FilesVolumeConfiguration): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesS3FilesVolumeConfigurationToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumes {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesVolumesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // containers - computed: true, optional: false, required: false
  private _containers = new DataAwsccBatchJobDefinitionEcsPropertiesTaskPropertiesContainersList(this, "containers", false);
  public get containers() {
    return this._containers;
  }

  // enable_execute_command - computed: true, optional: false, required: false
  public get enableExecuteCommand() {
    return this.getBooleanAttribute('enable_execute_command');
  }

  // execution_role_arn - computed: true, optional: false, required: false
  public get executionRoleArn() {
    return this.getStringAttribute('execution_role_arn');
  }

  // ipc_mode - computed: true, optional: false, required: false
  public get ipcMode() {
    return this.getStringAttribute('ipc_mode');
  }

  // pid_mode - computed: true, optional: false, required: false
  public get pidMode() {
    return this.getStringAttribute('pid_mode');
  }

  // task_role_arn - computed: true, optional: false, required: false
  public get taskRoleArn() {
    return this.getStringAttribute('task_role_arn');
  }

  // volumes - computed: true, optional: false, required: false
  private _volumes = new DataAwsccBatchJobDefinitionContainerPropertiesVolumesList(this, "volumes", false);
  public get volumes() {
    return this._volumes;
  }
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesOutputReference {
    return new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // task_properties - computed: true, optional: false, required: false
  private _taskProperties = new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesTaskPropertiesList(this, "task_properties", false);
  public get taskProperties() {
    return this._taskProperties;
  }
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersEnv {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersEnvToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersEnvToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersResources {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersResourcesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersResourcesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextCapabilities {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContext {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersVolumeMounts {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersVolumeMountsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersVolumeMountsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainers {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesImagePullSecrets {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesImagePullSecretsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesImagePullSecrets): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesImagePullSecretsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesImagePullSecrets): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesImagePullSecretsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersEnv {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersEnvToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersEnvToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersEnv): any {
  return dataAwsccBatchJobDefinitionContainerPropertiesEnvironmentToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersResources {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersResourcesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersResourcesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersResources): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersResourcesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextCapabilitiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextCapabilitiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextCapabilities): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextCapabilitiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContext {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersSecurityContextToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersVolumeMounts {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersVolumeMountsToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersVolumeMountsToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersVolumeMounts): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersVolumeMountsToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainers {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainersToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesInitContainers): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesContainersToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesMetadata {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesMetadataToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesMetadata): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesMetadataToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesMetadata): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesMetadataToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextSeccompProfile {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextSeccompProfile): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextSeccompProfileToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContext {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContextToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesSecurityContext): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesSecurityContextToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesEmptyDir {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesEmptyDirToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesEmptyDir): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesEmptyDirToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesEmptyDir): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesEmptyDirToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesHostPath {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesHostPathToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesHostPath): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesHostPathToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesHostPath): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesHostPathToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesPersistentVolumeClaim {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesPersistentVolumeClaim): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesPersistentVolumeClaim): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesPersistentVolumeClaimToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesSecret {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesSecretToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesSecret): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesSecretToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesSecret): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesSecretToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumes {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesVolumes): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesVolumesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodProperties): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesPodProperties): any {
  return dataAwsccBatchJobDefinitionEksPropertiesPodPropertiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksProperties): any {
  return dataAwsccBatchJobDefinitionEksPropertiesToTerraform(struct);
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksPropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEksProperties): any {
  return dataAwsccBatchJobDefinitionEksPropertiesToHclTerraform(struct);
}
export interface DataAwsccBatchJobDefinitionNodePropertiesNodeRangeProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangeProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodePropertiesNodeRangeProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionNodePropertiesNodeRangeProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionNodePropertiesNodeRangeProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // consumable_resource_properties - computed: true, optional: false, required: false
  private _consumableResourceProperties = new DataAwsccBatchJobDefinitionConsumableResourcePropertiesOutputReference(this, "consumable_resource_properties");
  public get consumableResourceProperties() {
    return this._consumableResourceProperties;
  }

  // container - computed: true, optional: false, required: false
  private _container = new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesContainerOutputReference(this, "container");
  public get container() {
    return this._container;
  }

  // ecs_properties - computed: true, optional: false, required: false
  private _ecsProperties = new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesEcsPropertiesOutputReference(this, "ecs_properties");
  public get ecsProperties() {
    return this._ecsProperties;
  }

  // eks_properties - computed: true, optional: false, required: false
  private _eksProperties = new DataAwsccBatchJobDefinitionEksPropertiesOutputReference(this, "eks_properties");
  public get eksProperties() {
    return this._eksProperties;
  }

  // instance_types - computed: true, optional: false, required: false
  public get instanceTypes() {
    return this.getListAttribute('instance_types');
  }

  // target_nodes - computed: true, optional: false, required: false
  public get targetNodes() {
    return this.getStringAttribute('target_nodes');
  }
}

export class DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesOutputReference {
    return new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionNodeProperties {
}

export function dataAwsccBatchJobDefinitionNodePropertiesToTerraform(struct?: DataAwsccBatchJobDefinitionNodeProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionNodePropertiesToHclTerraform(struct?: DataAwsccBatchJobDefinitionNodeProperties): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionNodePropertiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionNodeProperties | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionNodeProperties | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // main_node - computed: true, optional: false, required: false
  public get mainNode() {
    return this.getNumberAttribute('main_node');
  }

  // node_range_properties - computed: true, optional: false, required: false
  private _nodeRangeProperties = new DataAwsccBatchJobDefinitionNodePropertiesNodeRangePropertiesList(this, "node_range_properties", false);
  public get nodeRangeProperties() {
    return this._nodeRangeProperties;
  }

  // num_nodes - computed: true, optional: false, required: false
  public get numNodes() {
    return this.getNumberAttribute('num_nodes');
  }
}
export interface DataAwsccBatchJobDefinitionResourceRetentionPolicy {
}

export function dataAwsccBatchJobDefinitionResourceRetentionPolicyToTerraform(struct?: DataAwsccBatchJobDefinitionResourceRetentionPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionResourceRetentionPolicyToHclTerraform(struct?: DataAwsccBatchJobDefinitionResourceRetentionPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionResourceRetentionPolicyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionResourceRetentionPolicy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionResourceRetentionPolicy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // skip_deregister_on_update - computed: true, optional: false, required: false
  public get skipDeregisterOnUpdate() {
    return this.getBooleanAttribute('skip_deregister_on_update');
  }
}
export interface DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExit {
}

export function dataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitToTerraform(struct?: DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExit): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitToHclTerraform(struct?: DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExit): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExit | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExit | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // action - computed: true, optional: false, required: false
  public get action() {
    return this.getStringAttribute('action');
  }

  // on_exit_code - computed: true, optional: false, required: false
  public get onExitCode() {
    return this.getStringAttribute('on_exit_code');
  }

  // on_reason - computed: true, optional: false, required: false
  public get onReason() {
    return this.getStringAttribute('on_reason');
  }

  // on_status_reason - computed: true, optional: false, required: false
  public get onStatusReason() {
    return this.getStringAttribute('on_status_reason');
  }
}

export class DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitOutputReference {
    return new DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccBatchJobDefinitionRetryStrategy {
}

export function dataAwsccBatchJobDefinitionRetryStrategyToTerraform(struct?: DataAwsccBatchJobDefinitionRetryStrategy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionRetryStrategyToHclTerraform(struct?: DataAwsccBatchJobDefinitionRetryStrategy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionRetryStrategyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionRetryStrategy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionRetryStrategy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // attempts - computed: true, optional: false, required: false
  public get attempts() {
    return this.getNumberAttribute('attempts');
  }

  // evaluate_on_exit - computed: true, optional: false, required: false
  private _evaluateOnExit = new DataAwsccBatchJobDefinitionRetryStrategyEvaluateOnExitList(this, "evaluate_on_exit", false);
  public get evaluateOnExit() {
    return this._evaluateOnExit;
  }
}
export interface DataAwsccBatchJobDefinitionTimeout {
}

export function dataAwsccBatchJobDefinitionTimeoutToTerraform(struct?: DataAwsccBatchJobDefinitionTimeout): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccBatchJobDefinitionTimeoutToHclTerraform(struct?: DataAwsccBatchJobDefinitionTimeout): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccBatchJobDefinitionTimeoutOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccBatchJobDefinitionTimeout | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccBatchJobDefinitionTimeout | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // attempt_duration_seconds - computed: true, optional: false, required: false
  public get attemptDurationSeconds() {
    return this.getNumberAttribute('attempt_duration_seconds');
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/batch_job_definition awscc_batch_job_definition}
*/
export class DataAwsccBatchJobDefinition extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_batch_job_definition";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccBatchJobDefinition resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccBatchJobDefinition to import
  * @param importFromId The id of the existing DataAwsccBatchJobDefinition that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/batch_job_definition#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccBatchJobDefinition to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_batch_job_definition", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/batch_job_definition awscc_batch_job_definition} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccBatchJobDefinitionConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccBatchJobDefinitionConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_batch_job_definition',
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

  // consumable_resource_properties - computed: true, optional: false, required: false
  private _consumableResourceProperties = new DataAwsccBatchJobDefinitionConsumableResourcePropertiesOutputReference(this, "consumable_resource_properties");
  public get consumableResourceProperties() {
    return this._consumableResourceProperties;
  }

  // container_properties - computed: true, optional: false, required: false
  private _containerProperties = new DataAwsccBatchJobDefinitionContainerPropertiesOutputReference(this, "container_properties");
  public get containerProperties() {
    return this._containerProperties;
  }

  // ecs_properties - computed: true, optional: false, required: false
  private _ecsProperties = new DataAwsccBatchJobDefinitionEcsPropertiesOutputReference(this, "ecs_properties");
  public get ecsProperties() {
    return this._ecsProperties;
  }

  // eks_properties - computed: true, optional: false, required: false
  private _eksProperties = new DataAwsccBatchJobDefinitionEksPropertiesOutputReference(this, "eks_properties");
  public get eksProperties() {
    return this._eksProperties;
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

  // job_definition_arn - computed: true, optional: false, required: false
  public get jobDefinitionArn() {
    return this.getStringAttribute('job_definition_arn');
  }

  // job_definition_name - computed: true, optional: false, required: false
  public get jobDefinitionName() {
    return this.getStringAttribute('job_definition_name');
  }

  // node_properties - computed: true, optional: false, required: false
  private _nodeProperties = new DataAwsccBatchJobDefinitionNodePropertiesOutputReference(this, "node_properties");
  public get nodeProperties() {
    return this._nodeProperties;
  }

  // parameters - computed: true, optional: false, required: false
  private _parameters = new cdktn.StringMap(this, "parameters");
  public get parameters() {
    return this._parameters;
  }

  // platform_capabilities - computed: true, optional: false, required: false
  public get platformCapabilities() {
    return this.getListAttribute('platform_capabilities');
  }

  // propagate_tags - computed: true, optional: false, required: false
  public get propagateTags() {
    return this.getBooleanAttribute('propagate_tags');
  }

  // resource_retention_policy - computed: true, optional: false, required: false
  private _resourceRetentionPolicy = new DataAwsccBatchJobDefinitionResourceRetentionPolicyOutputReference(this, "resource_retention_policy");
  public get resourceRetentionPolicy() {
    return this._resourceRetentionPolicy;
  }

  // retry_strategy - computed: true, optional: false, required: false
  private _retryStrategy = new DataAwsccBatchJobDefinitionRetryStrategyOutputReference(this, "retry_strategy");
  public get retryStrategy() {
    return this._retryStrategy;
  }

  // scheduling_priority - computed: true, optional: false, required: false
  public get schedulingPriority() {
    return this.getNumberAttribute('scheduling_priority');
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new cdktn.StringMap(this, "tags");
  public get tags() {
    return this._tags;
  }

  // timeout - computed: true, optional: false, required: false
  private _timeout = new DataAwsccBatchJobDefinitionTimeoutOutputReference(this, "timeout");
  public get timeout() {
    return this._timeout;
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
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
