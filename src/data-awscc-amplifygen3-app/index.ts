/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccAmplifygen3AppConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#id DataAwsccAmplifygen3App#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccAmplifygen3AppBackend {
}

export function dataAwsccAmplifygen3AppBackendToTerraform(struct?: DataAwsccAmplifygen3AppBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppBackendToHclTerraform(struct?: DataAwsccAmplifygen3AppBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppBackend | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppBackend | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // migrations_directory - computed: true, optional: false, required: false
  public get migrationsDirectory() {
    return this.getStringAttribute('migrations_directory');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // backup_retention_days - computed: true, optional: false, required: false
  public get backupRetentionDays() {
    return this.getNumberAttribute('backup_retention_days');
  }

  // max_backend_capacity_units - computed: true, optional: false, required: false
  public get maxBackendCapacityUnits() {
    return this.getNumberAttribute('max_backend_capacity_units');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentBackend {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentBackendToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentBackend | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentBackend | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // auth - computed: true, optional: false, required: false
  public get auth() {
    return this.getStringAttribute('auth');
  }

  // database - computed: true, optional: false, required: false
  private _database = new DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(this, "database");
  public get database() {
    return this._database;
  }

  // database_log_config - computed: true, optional: false, required: false
  private _databaseLogConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference(this, "database_log_config");
  public get databaseLogConfig() {
    return this._databaseLogConfig;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // comment - computed: true, optional: false, required: false
  public get comment() {
    return this.getStringAttribute('comment');
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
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

export class DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference {
    return new DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // preset - computed: true, optional: false, required: false
  public get preset() {
    return this.getStringAttribute('preset');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // preset_config - computed: true, optional: false, required: false
  private _presetConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(this, "preset_config");
  public get presetConfig() {
    return this._presetConfig;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // build_network_connector_arn - computed: true, optional: false, required: false
  public get buildNetworkConnectorArn() {
    return this.getStringAttribute('build_network_connector_arn');
  }

  // compute_network_connector_arn - computed: true, optional: false, required: false
  public get computeNetworkConnectorArn() {
    return this.getStringAttribute('compute_network_connector_arn');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // branch_match_patterns - computed: true, optional: false, required: false
  public get branchMatchPatterns() {
    return this.getListAttribute('branch_match_patterns');
  }

  // deployment_trigger_events - computed: true, optional: false, required: false
  public get deploymentTriggerEvents() {
    return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // git_source - computed: true, optional: false, required: false
  private _gitSource = new DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(this, "git_source");
  public get gitSource() {
    return this._gitSource;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference {
    return new DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // routing_mode - computed: true, optional: false, required: false
  public get routingMode() {
    return this.getStringAttribute('routing_mode');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cookie_max_age_seconds - computed: true, optional: false, required: false
  public get cookieMaxAgeSeconds() {
    return this.getNumberAttribute('cookie_max_age_seconds');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironmentWeb {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentWebToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentWebToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironmentWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironmentWeb | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironmentWeb | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_log_config - computed: true, optional: false, required: false
  private _accessLogConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(this, "access_log_config");
  public get accessLogConfig() {
    return this._accessLogConfig;
  }

  // environment_alias_config - computed: true, optional: false, required: false
  private _environmentAliasConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(this, "environment_alias_config");
  public get environmentAliasConfig() {
    return this._environmentAliasConfig;
  }

  // skew_protection_config - computed: true, optional: false, required: false
  private _skewProtectionConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(this, "skew_protection_config");
  public get skewProtectionConfig() {
    return this._skewProtectionConfig;
  }
}
export interface DataAwsccAmplifygen3AppPreviewEnvironment {
}

export function dataAwsccAmplifygen3AppPreviewEnvironmentToTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppPreviewEnvironmentToHclTerraform(struct?: DataAwsccAmplifygen3AppPreviewEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppPreviewEnvironment | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppPreviewEnvironment | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // backend - computed: true, optional: false, required: false
  private _backend = new DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // environment_arn - computed: true, optional: false, required: false
  public get environmentArn() {
    return this.getStringAttribute('environment_arn');
  }

  // environment_name - computed: true, optional: false, required: false
  public get environmentName() {
    return this.getStringAttribute('environment_name');
  }

  // environment_role_arn - computed: true, optional: false, required: false
  public get environmentRoleArn() {
    return this.getStringAttribute('environment_role_arn');
  }

  // environment_role_permission_mode - computed: true, optional: false, required: false
  public get environmentRolePermissionMode() {
    return this.getStringAttribute('environment_role_permission_mode');
  }

  // environment_variables - computed: true, optional: false, required: false
  private _environmentVariables = new DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList(this, "environment_variables", false);
  public get environmentVariables() {
    return this._environmentVariables;
  }

  // gradual_rollout_config - computed: true, optional: false, required: false
  private _gradualRolloutConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(this, "gradual_rollout_config");
  public get gradualRolloutConfig() {
    return this._gradualRolloutConfig;
  }

  // network_config - computed: true, optional: false, required: false
  private _networkConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(this, "network_config");
  public get networkConfig() {
    return this._networkConfig;
  }

  // source_config - computed: true, optional: false, required: false
  private _sourceConfig = new DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }

  // waf_log_configs - computed: true, optional: false, required: false
  private _wafLogConfigs = new DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList(this, "waf_log_configs", false);
  public get wafLogConfigs() {
    return this._wafLogConfigs;
  }

  // web - computed: true, optional: false, required: false
  private _web = new DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference(this, "web");
  public get web() {
    return this._web;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // backup_retention_days - computed: true, optional: false, required: false
  public get backupRetentionDays() {
    return this.getNumberAttribute('backup_retention_days');
  }

  // max_backend_capacity_units - computed: true, optional: false, required: false
  public get maxBackendCapacityUnits() {
    return this.getNumberAttribute('max_backend_capacity_units');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentBackend {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentBackendToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentBackendToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentBackend): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentBackend | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentBackend | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // auth - computed: true, optional: false, required: false
  public get auth() {
    return this.getStringAttribute('auth');
  }

  // database - computed: true, optional: false, required: false
  private _database = new DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference(this, "database");
  public get database() {
    return this._database;
  }

  // database_log_config - computed: true, optional: false, required: false
  private _databaseLogConfig = new DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference(this, "database_log_config");
  public get databaseLogConfig() {
    return this._databaseLogConfig;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // comment - computed: true, optional: false, required: false
  public get comment() {
    return this.getStringAttribute('comment');
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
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

export class DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference {
    return new DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // preset - computed: true, optional: false, required: false
  public get preset() {
    return this.getStringAttribute('preset');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // preset_config - computed: true, optional: false, required: false
  private _presetConfig = new DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference(this, "preset_config");
  public get presetConfig() {
    return this._presetConfig;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // build_network_connector_arn - computed: true, optional: false, required: false
  public get buildNetworkConnectorArn() {
    return this.getStringAttribute('build_network_connector_arn');
  }

  // compute_network_connector_arn - computed: true, optional: false, required: false
  public get computeNetworkConnectorArn() {
    return this.getStringAttribute('compute_network_connector_arn');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // branch_match_patterns - computed: true, optional: false, required: false
  public get branchMatchPatterns() {
    return this.getListAttribute('branch_match_patterns');
  }

  // deployment_trigger_events - computed: true, optional: false, required: false
  public get deploymentTriggerEvents() {
    return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentSourceConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentSourceConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // git_source - computed: true, optional: false, required: false
  private _gitSource = new DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference(this, "git_source");
  public get gitSource() {
    return this._gitSource;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // scope - computed: true, optional: false, required: false
  public get scope() {
    return this.getStringAttribute('scope');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference {
    return new DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // bucket_arn - computed: true, optional: false, required: false
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }

  // sampling_rate - computed: true, optional: false, required: false
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: false, required: false
  private _cloudwatchLogsConfig = new DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }

  // s3_config - computed: true, optional: false, required: false
  private _s3Config = new DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // routing_mode - computed: true, optional: false, required: false
  public get routingMode() {
    return this.getStringAttribute('routing_mode');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cookie_max_age_seconds - computed: true, optional: false, required: false
  public get cookieMaxAgeSeconds() {
    return this.getNumberAttribute('cookie_max_age_seconds');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironmentWeb {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentWebToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentWebToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironmentWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironmentWeb | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironmentWeb | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_log_config - computed: true, optional: false, required: false
  private _accessLogConfig = new DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference(this, "access_log_config");
  public get accessLogConfig() {
    return this._accessLogConfig;
  }

  // environment_alias_config - computed: true, optional: false, required: false
  private _environmentAliasConfig = new DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference(this, "environment_alias_config");
  public get environmentAliasConfig() {
    return this._environmentAliasConfig;
  }

  // skew_protection_config - computed: true, optional: false, required: false
  private _skewProtectionConfig = new DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference(this, "skew_protection_config");
  public get skewProtectionConfig() {
    return this._skewProtectionConfig;
  }
}
export interface DataAwsccAmplifygen3AppProductionEnvironment {
}

export function dataAwsccAmplifygen3AppProductionEnvironmentToTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppProductionEnvironmentToHclTerraform(struct?: DataAwsccAmplifygen3AppProductionEnvironment): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppProductionEnvironmentOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppProductionEnvironment | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppProductionEnvironment | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // backend - computed: true, optional: false, required: false
  private _backend = new DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // environment_arn - computed: true, optional: false, required: false
  public get environmentArn() {
    return this.getStringAttribute('environment_arn');
  }

  // environment_name - computed: true, optional: false, required: false
  public get environmentName() {
    return this.getStringAttribute('environment_name');
  }

  // environment_role_arn - computed: true, optional: false, required: false
  public get environmentRoleArn() {
    return this.getStringAttribute('environment_role_arn');
  }

  // environment_role_permission_mode - computed: true, optional: false, required: false
  public get environmentRolePermissionMode() {
    return this.getStringAttribute('environment_role_permission_mode');
  }

  // environment_variables - computed: true, optional: false, required: false
  private _environmentVariables = new DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList(this, "environment_variables", false);
  public get environmentVariables() {
    return this._environmentVariables;
  }

  // gradual_rollout_config - computed: true, optional: false, required: false
  private _gradualRolloutConfig = new DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference(this, "gradual_rollout_config");
  public get gradualRolloutConfig() {
    return this._gradualRolloutConfig;
  }

  // network_config - computed: true, optional: false, required: false
  private _networkConfig = new DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference(this, "network_config");
  public get networkConfig() {
    return this._networkConfig;
  }

  // source_config - computed: true, optional: false, required: false
  private _sourceConfig = new DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }

  // waf_log_configs - computed: true, optional: false, required: false
  private _wafLogConfigs = new DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList(this, "waf_log_configs", false);
  public get wafLogConfigs() {
    return this._wafLogConfigs;
  }

  // web - computed: true, optional: false, required: false
  private _web = new DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference(this, "web");
  public get web() {
    return this._web;
  }
}
export interface DataAwsccAmplifygen3AppSourceConfigGitHubSource {
}

export function dataAwsccAmplifygen3AppSourceConfigGitHubSourceToTerraform(struct?: DataAwsccAmplifygen3AppSourceConfigGitHubSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppSourceConfigGitHubSourceToHclTerraform(struct?: DataAwsccAmplifygen3AppSourceConfigGitHubSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppSourceConfigGitHubSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppSourceConfigGitHubSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // production_branch - computed: true, optional: false, required: false
  public get productionBranch() {
    return this.getStringAttribute('production_branch');
  }

  // repository_url - computed: true, optional: false, required: false
  public get repositoryUrl() {
    return this.getStringAttribute('repository_url');
  }
}
export interface DataAwsccAmplifygen3AppSourceConfigGitLabSource {
}

export function dataAwsccAmplifygen3AppSourceConfigGitLabSourceToTerraform(struct?: DataAwsccAmplifygen3AppSourceConfigGitLabSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppSourceConfigGitLabSourceToHclTerraform(struct?: DataAwsccAmplifygen3AppSourceConfigGitLabSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppSourceConfigGitLabSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppSourceConfigGitLabSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // owner - computed: true, optional: false, required: false
  public get owner() {
    return this.getStringAttribute('owner');
  }

  // production_branch - computed: true, optional: false, required: false
  public get productionBranch() {
    return this.getStringAttribute('production_branch');
  }

  // repository_url - computed: true, optional: false, required: false
  public get repositoryUrl() {
    return this.getStringAttribute('repository_url');
  }
}
export interface DataAwsccAmplifygen3AppSourceConfig {
}

export function dataAwsccAmplifygen3AppSourceConfigToTerraform(struct?: DataAwsccAmplifygen3AppSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppSourceConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppSourceConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppSourceConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppSourceConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // git_hub_source - computed: true, optional: false, required: false
  private _gitHubSource = new DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference(this, "git_hub_source");
  public get gitHubSource() {
    return this._gitHubSource;
  }

  // git_lab_source - computed: true, optional: false, required: false
  private _gitLabSource = new DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference(this, "git_lab_source");
  public get gitLabSource() {
    return this._gitLabSource;
  }
}
export interface DataAwsccAmplifygen3AppTags {
}

export function dataAwsccAmplifygen3AppTagsToTerraform(struct?: DataAwsccAmplifygen3AppTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppTagsToHclTerraform(struct?: DataAwsccAmplifygen3AppTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccAmplifygen3AppTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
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

export class DataAwsccAmplifygen3AppTagsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccAmplifygen3AppTagsOutputReference {
    return new DataAwsccAmplifygen3AppTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccAmplifygen3AppWebBuildConfig {
}

export function dataAwsccAmplifygen3AppWebBuildConfigToTerraform(struct?: DataAwsccAmplifygen3AppWebBuildConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppWebBuildConfigToHclTerraform(struct?: DataAwsccAmplifygen3AppWebBuildConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppWebBuildConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppWebBuildConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppWebBuildConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // build_command - computed: true, optional: false, required: false
  public get buildCommand() {
    return this.getStringAttribute('build_command');
  }

  // install_command - computed: true, optional: false, required: false
  public get installCommand() {
    return this.getStringAttribute('install_command');
  }

  // output_directory - computed: true, optional: false, required: false
  public get outputDirectory() {
    return this.getStringAttribute('output_directory');
  }

  // root_directory - computed: true, optional: false, required: false
  public get rootDirectory() {
    return this.getStringAttribute('root_directory');
  }
}
export interface DataAwsccAmplifygen3AppWeb {
}

export function dataAwsccAmplifygen3AppWebToTerraform(struct?: DataAwsccAmplifygen3AppWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccAmplifygen3AppWebToHclTerraform(struct?: DataAwsccAmplifygen3AppWeb): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccAmplifygen3AppWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccAmplifygen3AppWeb | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccAmplifygen3AppWeb | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // build_config - computed: true, optional: false, required: false
  private _buildConfig = new DataAwsccAmplifygen3AppWebBuildConfigOutputReference(this, "build_config");
  public get buildConfig() {
    return this._buildConfig;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app awscc_amplifygen3_app}
*/
export class DataAwsccAmplifygen3App extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_amplifygen3_app";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccAmplifygen3App resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccAmplifygen3App to import
  * @param importFromId The id of the existing DataAwsccAmplifygen3App that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccAmplifygen3App to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_app", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app awscc_amplifygen3_app} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccAmplifygen3AppConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccAmplifygen3AppConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_amplifygen3_app',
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

  // app_arn - computed: true, optional: false, required: false
  public get appArn() {
    return this.getStringAttribute('app_arn');
  }

  // app_name - computed: true, optional: false, required: false
  public get appName() {
    return this.getStringAttribute('app_name');
  }

  // backend - computed: true, optional: false, required: false
  private _backend = new DataAwsccAmplifygen3AppBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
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

  // preview_environment - computed: true, optional: false, required: false
  private _previewEnvironment = new DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference(this, "preview_environment");
  public get previewEnvironment() {
    return this._previewEnvironment;
  }

  // production_environment - computed: true, optional: false, required: false
  private _productionEnvironment = new DataAwsccAmplifygen3AppProductionEnvironmentOutputReference(this, "production_environment");
  public get productionEnvironment() {
    return this._productionEnvironment;
  }

  // source_config - computed: true, optional: false, required: false
  private _sourceConfig = new DataAwsccAmplifygen3AppSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsccAmplifygen3AppTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }

  // web - computed: true, optional: false, required: false
  private _web = new DataAwsccAmplifygen3AppWebOutputReference(this, "web");
  public get web() {
    return this._web;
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
