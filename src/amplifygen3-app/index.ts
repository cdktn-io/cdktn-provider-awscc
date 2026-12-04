/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface Amplifygen3AppConfig extends cdktn.TerraformMetaArguments {
  /**
  * The name of the app.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name Amplifygen3App#app_name}
  */
  readonly appName: string;
  /**
  * The app's backend. An empty object adds a backend with default settings. Removing it deletes the backend and its data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend Amplifygen3App#backend}
  */
  readonly backend?: Amplifygen3AppBackend;
  /**
  * Configuration of the app's preview environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment Amplifygen3App#preview_environment}
  */
  readonly previewEnvironment: Amplifygen3AppPreviewEnvironment;
  /**
  * Configuration of the app's production environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment Amplifygen3App#production_environment}
  */
  readonly productionEnvironment: Amplifygen3AppProductionEnvironment;
  /**
  * The Git repository the app builds from. Specify exactly one source.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config Amplifygen3App#source_config}
  */
  readonly sourceConfig?: Amplifygen3AppSourceConfig;
  /**
  * Tags to apply to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags Amplifygen3App#tags}
  */
  readonly tags?: Amplifygen3AppTags[] | cdktn.IResolvable;
  /**
  * Web hosting settings for the app.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web Amplifygen3App#web}
  */
  readonly web?: Amplifygen3AppWeb;
}
export interface Amplifygen3AppBackend {
  /**
  * Where the migration files are, as a path from the root of the source.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory Amplifygen3App#migrations_directory}
  */
  readonly migrationsDirectory?: string;
}

export function amplifygen3AppBackendToTerraform(struct?: Amplifygen3AppBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    migrations_directory: cdktn.stringToTerraform(struct!.migrationsDirectory),
  }
}


export function amplifygen3AppBackendToHclTerraform(struct?: Amplifygen3AppBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    migrations_directory: {
      value: cdktn.stringToHclTerraform(struct!.migrationsDirectory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppBackend | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._migrationsDirectory !== undefined) {
      hasAnyValues = true;
      internalValueResult.migrationsDirectory = this._migrationsDirectory;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppBackend | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._migrationsDirectory = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._migrationsDirectory = value.migrationsDirectory;
    }
  }

  // migrations_directory - computed: true, optional: true, required: false
  private _migrationsDirectory?: string; 
  public get migrationsDirectory() {
    return this.getStringAttribute('migrations_directory');
  }
  public set migrationsDirectory(value: string) {
    this._migrationsDirectory = value;
  }
  public resetMigrationsDirectory() {
    this._migrationsDirectory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get migrationsDirectoryInput() {
    return this._migrationsDirectory;
  }
}
export interface Amplifygen3AppPreviewEnvironmentBackendDatabase {
  /**
  * The number of days to keep database backups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days Amplifygen3App#backup_retention_days}
  */
  readonly backupRetentionDays?: number;
  /**
  * The maximum backend capacity units.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units Amplifygen3App#max_backend_capacity_units}
  */
  readonly maxBackendCapacityUnits?: number;
}

export function amplifygen3AppPreviewEnvironmentBackendDatabaseToTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabase | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backup_retention_days: cdktn.numberToTerraform(struct!.backupRetentionDays),
    max_backend_capacity_units: cdktn.numberToTerraform(struct!.maxBackendCapacityUnits),
  }
}


export function amplifygen3AppPreviewEnvironmentBackendDatabaseToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabase | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backup_retention_days: {
      value: cdktn.numberToHclTerraform(struct!.backupRetentionDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_backend_capacity_units: {
      value: cdktn.numberToHclTerraform(struct!.maxBackendCapacityUnits),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentBackendDatabase | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backupRetentionDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.backupRetentionDays = this._backupRetentionDays;
    }
    if (this._maxBackendCapacityUnits !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxBackendCapacityUnits = this._maxBackendCapacityUnits;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentBackendDatabase | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._backupRetentionDays = undefined;
      this._maxBackendCapacityUnits = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._backupRetentionDays = value.backupRetentionDays;
      this._maxBackendCapacityUnits = value.maxBackendCapacityUnits;
    }
  }

  // backup_retention_days - computed: true, optional: true, required: false
  private _backupRetentionDays?: number; 
  public get backupRetentionDays() {
    return this.getNumberAttribute('backup_retention_days');
  }
  public set backupRetentionDays(value: number) {
    this._backupRetentionDays = value;
  }
  public resetBackupRetentionDays() {
    this._backupRetentionDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backupRetentionDaysInput() {
    return this._backupRetentionDays;
  }

  // max_backend_capacity_units - computed: true, optional: true, required: false
  private _maxBackendCapacityUnits?: number; 
  public get maxBackendCapacityUnits() {
    return this.getNumberAttribute('max_backend_capacity_units');
  }
  public set maxBackendCapacityUnits(value: number) {
    this._maxBackendCapacityUnits = value;
  }
  public resetMaxBackendCapacityUnits() {
    this._maxBackendCapacityUnits = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxBackendCapacityUnitsInput() {
    return this._maxBackendCapacityUnits;
  }
}
export interface Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig {
  /**
  * Delivery of database logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
  /**
  * Delivery of database logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config;
}

export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironmentBackend {
  /**
  * The authentication configuration document.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth Amplifygen3App#auth}
  */
  readonly auth?: string;
  /**
  * Database settings for the environment's backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database Amplifygen3App#database}
  */
  readonly database?: Amplifygen3AppPreviewEnvironmentBackendDatabase;
  /**
  * Database log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config Amplifygen3App#database_log_config}
  */
  readonly databaseLogConfig?: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig;
}

export function amplifygen3AppPreviewEnvironmentBackendToTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth: cdktn.stringToTerraform(struct!.auth),
    database: amplifygen3AppPreviewEnvironmentBackendDatabaseToTerraform(struct!.database),
    database_log_config: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToTerraform(struct!.databaseLogConfig),
  }
}


export function amplifygen3AppPreviewEnvironmentBackendToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth: {
      value: cdktn.stringToHclTerraform(struct!.auth),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    database: {
      value: amplifygen3AppPreviewEnvironmentBackendDatabaseToHclTerraform(struct!.database),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentBackendDatabase",
    },
    database_log_config: {
      value: amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigToHclTerraform(struct!.databaseLogConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentBackend | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._auth !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth;
    }
    if (this._database?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.database = this._database?.internalValue;
    }
    if (this._databaseLogConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.databaseLogConfig = this._databaseLogConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentBackend | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._auth = undefined;
      this._database.internalValue = undefined;
      this._databaseLogConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._auth = value.auth;
      this._database.internalValue = value.database;
      this._databaseLogConfig.internalValue = value.databaseLogConfig;
    }
  }

  // auth - computed: true, optional: true, required: false
  private _auth?: string; 
  public get auth() {
    return this.getStringAttribute('auth');
  }
  public set auth(value: string) {
    this._auth = value;
  }
  public resetAuth() {
    this._auth = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth;
  }

  // database - computed: true, optional: true, required: false
  private _database = new Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(this, "database");
  public get database() {
    return this._database;
  }
  public putDatabase(value: Amplifygen3AppPreviewEnvironmentBackendDatabase) {
    this._database.internalValue = value;
  }
  public resetDatabase() {
    this._database.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseInput() {
    return this._database.internalValue;
  }

  // database_log_config - computed: true, optional: true, required: false
  private _databaseLogConfig = new Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference(this, "database_log_config");
  public get databaseLogConfig() {
    return this._databaseLogConfig;
  }
  public putDatabaseLogConfig(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig) {
    this._databaseLogConfig.internalValue = value;
  }
  public resetDatabaseLogConfig() {
    this._databaseLogConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseLogConfigInput() {
    return this._databaseLogConfig.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironmentEnvironmentVariables {
  /**
  * A comment about the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment Amplifygen3App#comment}
  */
  readonly comment?: string;
  /**
  * The name of the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key Amplifygen3App#key}
  */
  readonly key?: string;
  /**
  * Where the environment variable is available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether the value is plaintext or sensitive.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type Amplifygen3App#type}
  */
  readonly type?: string;
  /**
  * The write-only value of the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value Amplifygen3App#value}
  */
  readonly value?: string;
}

export function amplifygen3AppPreviewEnvironmentEnvironmentVariablesToTerraform(struct?: Amplifygen3AppPreviewEnvironmentEnvironmentVariables | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    comment: cdktn.stringToTerraform(struct!.comment),
    key: cdktn.stringToTerraform(struct!.key),
    scope: cdktn.stringToTerraform(struct!.scope),
    type: cdktn.stringToTerraform(struct!.type),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function amplifygen3AppPreviewEnvironmentEnvironmentVariablesToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentEnvironmentVariables | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    comment: {
      value: cdktn.stringToHclTerraform(struct!.comment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentEnvironmentVariables | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._comment !== undefined) {
      hasAnyValues = true;
      internalValueResult.comment = this._comment;
    }
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentEnvironmentVariables | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._comment = undefined;
      this._key = undefined;
      this._scope = undefined;
      this._type = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._comment = value.comment;
      this._key = value.key;
      this._scope = value.scope;
      this._type = value.type;
      this._value = value.value;
    }
  }

  // comment - computed: true, optional: true, required: false
  private _comment?: string; 
  public get comment() {
    return this.getStringAttribute('comment');
  }
  public set comment(value: string) {
    this._comment = value;
  }
  public resetComment() {
    this._comment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get commentInput() {
    return this._comment;
  }

  // key - computed: true, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // type - computed: true, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference {
    return new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig {
  /**
  * The rollout preset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset Amplifygen3App#preset}
  */
  readonly preset?: string;
}

export function amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    preset: cdktn.stringToTerraform(struct!.preset),
  }
}


export function amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    preset: {
      value: cdktn.stringToHclTerraform(struct!.preset),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._preset !== undefined) {
      hasAnyValues = true;
      internalValueResult.preset = this._preset;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._preset = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._preset = value.preset;
    }
  }

  // preset - computed: true, optional: true, required: false
  private _preset?: string; 
  public get preset() {
    return this.getStringAttribute('preset');
  }
  public set preset(value: string) {
    this._preset = value;
  }
  public resetPreset() {
    this._preset = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get presetInput() {
    return this._preset;
  }
}
export interface Amplifygen3AppPreviewEnvironmentGradualRolloutConfig {
  /**
  * A preset gradual rollout strategy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config Amplifygen3App#preset_config}
  */
  readonly presetConfig?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig;
}

export function amplifygen3AppPreviewEnvironmentGradualRolloutConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    preset_config: amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct!.presetConfig),
  }
}


export function amplifygen3AppPreviewEnvironmentGradualRolloutConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    preset_config: {
      value: amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct!.presetConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentGradualRolloutConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._presetConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.presetConfig = this._presetConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._presetConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._presetConfig.internalValue = value.presetConfig;
    }
  }

  // preset_config - computed: true, optional: true, required: false
  private _presetConfig = new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(this, "preset_config");
  public get presetConfig() {
    return this._presetConfig;
  }
  public putPresetConfig(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig) {
    this._presetConfig.internalValue = value;
  }
  public resetPresetConfig() {
    this._presetConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get presetConfigInput() {
    return this._presetConfig.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironmentNetworkConfig {
  /**
  * The ARN of the network connector that builds use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn Amplifygen3App#build_network_connector_arn}
  */
  readonly buildNetworkConnectorArn?: string;
  /**
  * The ARN of the network connector that runtime compute uses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn Amplifygen3App#compute_network_connector_arn}
  */
  readonly computeNetworkConnectorArn?: string;
}

export function amplifygen3AppPreviewEnvironmentNetworkConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentNetworkConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    build_network_connector_arn: cdktn.stringToTerraform(struct!.buildNetworkConnectorArn),
    compute_network_connector_arn: cdktn.stringToTerraform(struct!.computeNetworkConnectorArn),
  }
}


export function amplifygen3AppPreviewEnvironmentNetworkConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentNetworkConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    build_network_connector_arn: {
      value: cdktn.stringToHclTerraform(struct!.buildNetworkConnectorArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compute_network_connector_arn: {
      value: cdktn.stringToHclTerraform(struct!.computeNetworkConnectorArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentNetworkConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buildNetworkConnectorArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.buildNetworkConnectorArn = this._buildNetworkConnectorArn;
    }
    if (this._computeNetworkConnectorArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.computeNetworkConnectorArn = this._computeNetworkConnectorArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentNetworkConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buildNetworkConnectorArn = undefined;
      this._computeNetworkConnectorArn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buildNetworkConnectorArn = value.buildNetworkConnectorArn;
      this._computeNetworkConnectorArn = value.computeNetworkConnectorArn;
    }
  }

  // build_network_connector_arn - computed: true, optional: true, required: false
  private _buildNetworkConnectorArn?: string; 
  public get buildNetworkConnectorArn() {
    return this.getStringAttribute('build_network_connector_arn');
  }
  public set buildNetworkConnectorArn(value: string) {
    this._buildNetworkConnectorArn = value;
  }
  public resetBuildNetworkConnectorArn() {
    this._buildNetworkConnectorArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get buildNetworkConnectorArnInput() {
    return this._buildNetworkConnectorArn;
  }

  // compute_network_connector_arn - computed: true, optional: true, required: false
  private _computeNetworkConnectorArn?: string; 
  public get computeNetworkConnectorArn() {
    return this.getStringAttribute('compute_network_connector_arn');
  }
  public set computeNetworkConnectorArn(value: string) {
    this._computeNetworkConnectorArn = value;
  }
  public resetComputeNetworkConnectorArn() {
    this._computeNetworkConnectorArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get computeNetworkConnectorArnInput() {
    return this._computeNetworkConnectorArn;
  }
}
export interface Amplifygen3AppPreviewEnvironmentSourceConfigGitSource {
  /**
  * Patterns of the branches that the environment deploys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns Amplifygen3App#branch_match_patterns}
  */
  readonly branchMatchPatterns?: string[];
  /**
  * The Git events that start a deployment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events Amplifygen3App#deployment_trigger_events}
  */
  readonly deploymentTriggerEvents?: string[];
}

export function amplifygen3AppPreviewEnvironmentSourceConfigGitSourceToTerraform(struct?: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    branch_match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.branchMatchPatterns),
    deployment_trigger_events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deploymentTriggerEvents),
  }
}


export function amplifygen3AppPreviewEnvironmentSourceConfigGitSourceToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    branch_match_patterns: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.branchMatchPatterns),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    deployment_trigger_events: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deploymentTriggerEvents),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentSourceConfigGitSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._branchMatchPatterns !== undefined) {
      hasAnyValues = true;
      internalValueResult.branchMatchPatterns = this._branchMatchPatterns;
    }
    if (this._deploymentTriggerEvents !== undefined) {
      hasAnyValues = true;
      internalValueResult.deploymentTriggerEvents = this._deploymentTriggerEvents;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._branchMatchPatterns = undefined;
      this._deploymentTriggerEvents = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._branchMatchPatterns = value.branchMatchPatterns;
      this._deploymentTriggerEvents = value.deploymentTriggerEvents;
    }
  }

  // branch_match_patterns - computed: true, optional: true, required: false
  private _branchMatchPatterns?: string[]; 
  public get branchMatchPatterns() {
    return this.getListAttribute('branch_match_patterns');
  }
  public set branchMatchPatterns(value: string[]) {
    this._branchMatchPatterns = value;
  }
  public resetBranchMatchPatterns() {
    this._branchMatchPatterns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get branchMatchPatternsInput() {
    return this._branchMatchPatterns;
  }

  // deployment_trigger_events - computed: true, optional: true, required: false
  private _deploymentTriggerEvents?: string[]; 
  public get deploymentTriggerEvents() {
    return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
  }
  public set deploymentTriggerEvents(value: string[]) {
    this._deploymentTriggerEvents = value;
  }
  public resetDeploymentTriggerEvents() {
    this._deploymentTriggerEvents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deploymentTriggerEventsInput() {
    return this._deploymentTriggerEvents;
  }
}
export interface Amplifygen3AppPreviewEnvironmentSourceConfig {
  /**
  * The Git branches the environment deploys from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source Amplifygen3App#git_source}
  */
  readonly gitSource?: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource;
}

export function amplifygen3AppPreviewEnvironmentSourceConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    git_source: amplifygen3AppPreviewEnvironmentSourceConfigGitSourceToTerraform(struct!.gitSource),
  }
}


export function amplifygen3AppPreviewEnvironmentSourceConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    git_source: {
      value: amplifygen3AppPreviewEnvironmentSourceConfigGitSourceToHclTerraform(struct!.gitSource),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentSourceConfigGitSource",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentSourceConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._gitSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gitSource = this._gitSource?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentSourceConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._gitSource.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._gitSource.internalValue = value.gitSource;
    }
  }

  // git_source - computed: true, optional: true, required: false
  private _gitSource = new Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(this, "git_source");
  public get gitSource() {
    return this._gitSource;
  }
  public putGitSource(value: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource) {
    this._gitSource.internalValue = value;
  }
  public resetGitSource() {
    this._gitSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gitSourceInput() {
    return this._gitSource.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig {
  /**
  * The ARN of the log group that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn Amplifygen3App#log_group_arn}
  */
  readonly logGroupArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Which requests to log.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    log_group_arn: cdktn.stringToTerraform(struct!.logGroupArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    scope: cdktn.stringToTerraform(struct!.scope),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    log_group_arn: {
      value: cdktn.stringToHclTerraform(struct!.logGroupArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._logGroupArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.logGroupArn = this._logGroupArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._logGroupArn = undefined;
      this._samplingRate = undefined;
      this._scope = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._logGroupArn = value.logGroupArn;
      this._samplingRate = value.samplingRate;
      this._scope = value.scope;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: true, required: false
  private _logGroupArn?: string; 
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }
  public set logGroupArn(value: string) {
    this._logGroupArn = value;
  }
  public resetLogGroupArn() {
    this._logGroupArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logGroupArnInput() {
    return this._logGroupArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Which requests to log.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    scope: cdktn.stringToTerraform(struct!.scope),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._scope = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._scope = value.scope;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWafLogConfigs {
  /**
  * Delivery of WAF logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig;
  /**
  * Delivery of WAF logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config;
}

export function amplifygen3AppPreviewEnvironmentWafLogConfigsToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppPreviewEnvironmentWafLogConfigsToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWafLogConfigs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWafLogConfigs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWafLogConfigs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}

export class Amplifygen3AppPreviewEnvironmentWafLogConfigsList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3AppPreviewEnvironmentWafLogConfigs[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference {
    return new Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWebAccessLogConfig {
  /**
  * Delivery of access logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
  /**
  * Delivery of access logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config;
}

export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppPreviewEnvironmentWebAccessLogConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWebAccessLogConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig {
  /**
  * The routing mode.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode Amplifygen3App#routing_mode}
  */
  readonly routingMode?: string;
}

export function amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    routing_mode: cdktn.stringToTerraform(struct!.routingMode),
  }
}


export function amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    routing_mode: {
      value: cdktn.stringToHclTerraform(struct!.routingMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._routingMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.routingMode = this._routingMode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._routingMode = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._routingMode = value.routingMode;
    }
  }

  // routing_mode - computed: true, optional: true, required: false
  private _routingMode?: string; 
  public get routingMode() {
    return this.getStringAttribute('routing_mode');
  }
  public set routingMode(value: string) {
    this._routingMode = value;
  }
  public resetRoutingMode() {
    this._routingMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get routingModeInput() {
    return this._routingMode;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig {
  /**
  * The maximum age of the skew protection cookie, in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds Amplifygen3App#cookie_max_age_seconds}
  */
  readonly cookieMaxAgeSeconds?: number;
  /**
  * Whether skew protection is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cookie_max_age_seconds: cdktn.numberToTerraform(struct!.cookieMaxAgeSeconds),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cookie_max_age_seconds: {
      value: cdktn.numberToHclTerraform(struct!.cookieMaxAgeSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cookieMaxAgeSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.cookieMaxAgeSeconds = this._cookieMaxAgeSeconds;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cookieMaxAgeSeconds = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cookieMaxAgeSeconds = value.cookieMaxAgeSeconds;
      this._status = value.status;
    }
  }

  // cookie_max_age_seconds - computed: true, optional: true, required: false
  private _cookieMaxAgeSeconds?: number; 
  public get cookieMaxAgeSeconds() {
    return this.getNumberAttribute('cookie_max_age_seconds');
  }
  public set cookieMaxAgeSeconds(value: number) {
    this._cookieMaxAgeSeconds = value;
  }
  public resetCookieMaxAgeSeconds() {
    this._cookieMaxAgeSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cookieMaxAgeSecondsInput() {
    return this._cookieMaxAgeSeconds;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppPreviewEnvironmentWeb {
  /**
  * Access log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config Amplifygen3App#access_log_config}
  */
  readonly accessLogConfig?: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig;
  /**
  * How the environment alias routes traffic.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config Amplifygen3App#environment_alias_config}
  */
  readonly environmentAliasConfig?: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig;
  /**
  * Skew protection settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config Amplifygen3App#skew_protection_config}
  */
  readonly skewProtectionConfig?: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig;
}

export function amplifygen3AppPreviewEnvironmentWebToTerraform(struct?: Amplifygen3AppPreviewEnvironmentWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_log_config: amplifygen3AppPreviewEnvironmentWebAccessLogConfigToTerraform(struct!.accessLogConfig),
    environment_alias_config: amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToTerraform(struct!.environmentAliasConfig),
    skew_protection_config: amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToTerraform(struct!.skewProtectionConfig),
  }
}


export function amplifygen3AppPreviewEnvironmentWebToHclTerraform(struct?: Amplifygen3AppPreviewEnvironmentWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_log_config: {
      value: amplifygen3AppPreviewEnvironmentWebAccessLogConfigToHclTerraform(struct!.accessLogConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWebAccessLogConfig",
    },
    environment_alias_config: {
      value: amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct!.environmentAliasConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig",
    },
    skew_protection_config: {
      value: amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigToHclTerraform(struct!.skewProtectionConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironmentWeb | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessLogConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessLogConfig = this._accessLogConfig?.internalValue;
    }
    if (this._environmentAliasConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentAliasConfig = this._environmentAliasConfig?.internalValue;
    }
    if (this._skewProtectionConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.skewProtectionConfig = this._skewProtectionConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironmentWeb | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accessLogConfig.internalValue = undefined;
      this._environmentAliasConfig.internalValue = undefined;
      this._skewProtectionConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accessLogConfig.internalValue = value.accessLogConfig;
      this._environmentAliasConfig.internalValue = value.environmentAliasConfig;
      this._skewProtectionConfig.internalValue = value.skewProtectionConfig;
    }
  }

  // access_log_config - computed: true, optional: true, required: false
  private _accessLogConfig = new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(this, "access_log_config");
  public get accessLogConfig() {
    return this._accessLogConfig;
  }
  public putAccessLogConfig(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig) {
    this._accessLogConfig.internalValue = value;
  }
  public resetAccessLogConfig() {
    this._accessLogConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessLogConfigInput() {
    return this._accessLogConfig.internalValue;
  }

  // environment_alias_config - computed: true, optional: true, required: false
  private _environmentAliasConfig = new Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(this, "environment_alias_config");
  public get environmentAliasConfig() {
    return this._environmentAliasConfig;
  }
  public putEnvironmentAliasConfig(value: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig) {
    this._environmentAliasConfig.internalValue = value;
  }
  public resetEnvironmentAliasConfig() {
    this._environmentAliasConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentAliasConfigInput() {
    return this._environmentAliasConfig.internalValue;
  }

  // skew_protection_config - computed: true, optional: true, required: false
  private _skewProtectionConfig = new Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(this, "skew_protection_config");
  public get skewProtectionConfig() {
    return this._skewProtectionConfig;
  }
  public putSkewProtectionConfig(value: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig) {
    this._skewProtectionConfig.internalValue = value;
  }
  public resetSkewProtectionConfig() {
    this._skewProtectionConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get skewProtectionConfigInput() {
    return this._skewProtectionConfig.internalValue;
  }
}
export interface Amplifygen3AppPreviewEnvironment {
  /**
  * Backend settings for the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend Amplifygen3App#backend}
  */
  readonly backend?: Amplifygen3AppPreviewEnvironmentBackend;
  /**
  * The ARN of the IAM role that the environment's compute assumes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn Amplifygen3App#environment_role_arn}
  */
  readonly environmentRoleArn: string;
  /**
  * SCOPED limits the role with session policies; FULL assumes it with its full permissions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode Amplifygen3App#environment_role_permission_mode}
  */
  readonly environmentRolePermissionMode?: string;
  /**
  * Environment variables for the environment. Changes take effect on the next deployment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables Amplifygen3App#environment_variables}
  */
  readonly environmentVariables?: Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] | cdktn.IResolvable;
  /**
  * How deployments roll out to the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config Amplifygen3App#gradual_rollout_config}
  */
  readonly gradualRolloutConfig?: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig;
  /**
  * The network connectors that the environment's build and runtime compute use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config Amplifygen3App#network_config}
  */
  readonly networkConfig?: Amplifygen3AppPreviewEnvironmentNetworkConfig;
  /**
  * The source configuration of the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config Amplifygen3App#source_config}
  */
  readonly sourceConfig?: Amplifygen3AppPreviewEnvironmentSourceConfig;
  /**
  * WAF log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs Amplifygen3App#waf_log_configs}
  */
  readonly wafLogConfigs?: Amplifygen3AppPreviewEnvironmentWafLogConfigs[] | cdktn.IResolvable;
  /**
  * Web hosting settings for the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web Amplifygen3App#web}
  */
  readonly web?: Amplifygen3AppPreviewEnvironmentWeb;
}

export function amplifygen3AppPreviewEnvironmentToTerraform(struct?: Amplifygen3AppPreviewEnvironment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backend: amplifygen3AppPreviewEnvironmentBackendToTerraform(struct!.backend),
    environment_role_arn: cdktn.stringToTerraform(struct!.environmentRoleArn),
    environment_role_permission_mode: cdktn.stringToTerraform(struct!.environmentRolePermissionMode),
    environment_variables: cdktn.listMapper(amplifygen3AppPreviewEnvironmentEnvironmentVariablesToTerraform, false)(struct!.environmentVariables),
    gradual_rollout_config: amplifygen3AppPreviewEnvironmentGradualRolloutConfigToTerraform(struct!.gradualRolloutConfig),
    network_config: amplifygen3AppPreviewEnvironmentNetworkConfigToTerraform(struct!.networkConfig),
    source_config: amplifygen3AppPreviewEnvironmentSourceConfigToTerraform(struct!.sourceConfig),
    waf_log_configs: cdktn.listMapper(amplifygen3AppPreviewEnvironmentWafLogConfigsToTerraform, false)(struct!.wafLogConfigs),
    web: amplifygen3AppPreviewEnvironmentWebToTerraform(struct!.web),
  }
}


export function amplifygen3AppPreviewEnvironmentToHclTerraform(struct?: Amplifygen3AppPreviewEnvironment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backend: {
      value: amplifygen3AppPreviewEnvironmentBackendToHclTerraform(struct!.backend),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentBackend",
    },
    environment_role_arn: {
      value: cdktn.stringToHclTerraform(struct!.environmentRoleArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment_role_permission_mode: {
      value: cdktn.stringToHclTerraform(struct!.environmentRolePermissionMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment_variables: {
      value: cdktn.listMapperHcl(amplifygen3AppPreviewEnvironmentEnvironmentVariablesToHclTerraform, false)(struct!.environmentVariables),
      isBlock: true,
      type: "list",
      storageClassType: "Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList",
    },
    gradual_rollout_config: {
      value: amplifygen3AppPreviewEnvironmentGradualRolloutConfigToHclTerraform(struct!.gradualRolloutConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentGradualRolloutConfig",
    },
    network_config: {
      value: amplifygen3AppPreviewEnvironmentNetworkConfigToHclTerraform(struct!.networkConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentNetworkConfig",
    },
    source_config: {
      value: amplifygen3AppPreviewEnvironmentSourceConfigToHclTerraform(struct!.sourceConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentSourceConfig",
    },
    waf_log_configs: {
      value: cdktn.listMapperHcl(amplifygen3AppPreviewEnvironmentWafLogConfigsToHclTerraform, false)(struct!.wafLogConfigs),
      isBlock: true,
      type: "list",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWafLogConfigsList",
    },
    web: {
      value: amplifygen3AppPreviewEnvironmentWebToHclTerraform(struct!.web),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppPreviewEnvironmentWeb",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppPreviewEnvironmentOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppPreviewEnvironment | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backend?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.backend = this._backend?.internalValue;
    }
    if (this._environmentRoleArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentRoleArn = this._environmentRoleArn;
    }
    if (this._environmentRolePermissionMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentRolePermissionMode = this._environmentRolePermissionMode;
    }
    if (this._environmentVariables?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentVariables = this._environmentVariables?.internalValue;
    }
    if (this._gradualRolloutConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gradualRolloutConfig = this._gradualRolloutConfig?.internalValue;
    }
    if (this._networkConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.networkConfig = this._networkConfig?.internalValue;
    }
    if (this._sourceConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceConfig = this._sourceConfig?.internalValue;
    }
    if (this._wafLogConfigs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.wafLogConfigs = this._wafLogConfigs?.internalValue;
    }
    if (this._web?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.web = this._web?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppPreviewEnvironment | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._backend.internalValue = undefined;
      this._environmentRoleArn = undefined;
      this._environmentRolePermissionMode = undefined;
      this._environmentVariables.internalValue = undefined;
      this._gradualRolloutConfig.internalValue = undefined;
      this._networkConfig.internalValue = undefined;
      this._sourceConfig.internalValue = undefined;
      this._wafLogConfigs.internalValue = undefined;
      this._web.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._backend.internalValue = value.backend;
      this._environmentRoleArn = value.environmentRoleArn;
      this._environmentRolePermissionMode = value.environmentRolePermissionMode;
      this._environmentVariables.internalValue = value.environmentVariables;
      this._gradualRolloutConfig.internalValue = value.gradualRolloutConfig;
      this._networkConfig.internalValue = value.networkConfig;
      this._sourceConfig.internalValue = value.sourceConfig;
      this._wafLogConfigs.internalValue = value.wafLogConfigs;
      this._web.internalValue = value.web;
    }
  }

  // backend - computed: true, optional: true, required: false
  private _backend = new Amplifygen3AppPreviewEnvironmentBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }
  public putBackend(value: Amplifygen3AppPreviewEnvironmentBackend) {
    this._backend.internalValue = value;
  }
  public resetBackend() {
    this._backend.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backendInput() {
    return this._backend.internalValue;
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

  // environment_role_arn - computed: false, optional: false, required: true
  private _environmentRoleArn?: string; 
  public get environmentRoleArn() {
    return this.getStringAttribute('environment_role_arn');
  }
  public set environmentRoleArn(value: string) {
    this._environmentRoleArn = value;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentRoleArnInput() {
    return this._environmentRoleArn;
  }

  // environment_role_permission_mode - computed: true, optional: true, required: false
  private _environmentRolePermissionMode?: string; 
  public get environmentRolePermissionMode() {
    return this.getStringAttribute('environment_role_permission_mode');
  }
  public set environmentRolePermissionMode(value: string) {
    this._environmentRolePermissionMode = value;
  }
  public resetEnvironmentRolePermissionMode() {
    this._environmentRolePermissionMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentRolePermissionModeInput() {
    return this._environmentRolePermissionMode;
  }

  // environment_variables - computed: true, optional: true, required: false
  private _environmentVariables = new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList(this, "environment_variables", false);
  public get environmentVariables() {
    return this._environmentVariables;
  }
  public putEnvironmentVariables(value: Amplifygen3AppPreviewEnvironmentEnvironmentVariables[] | cdktn.IResolvable) {
    this._environmentVariables.internalValue = value;
  }
  public resetEnvironmentVariables() {
    this._environmentVariables.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentVariablesInput() {
    return this._environmentVariables.internalValue;
  }

  // gradual_rollout_config - computed: true, optional: true, required: false
  private _gradualRolloutConfig = new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(this, "gradual_rollout_config");
  public get gradualRolloutConfig() {
    return this._gradualRolloutConfig;
  }
  public putGradualRolloutConfig(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig) {
    this._gradualRolloutConfig.internalValue = value;
  }
  public resetGradualRolloutConfig() {
    this._gradualRolloutConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gradualRolloutConfigInput() {
    return this._gradualRolloutConfig.internalValue;
  }

  // network_config - computed: true, optional: true, required: false
  private _networkConfig = new Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(this, "network_config");
  public get networkConfig() {
    return this._networkConfig;
  }
  public putNetworkConfig(value: Amplifygen3AppPreviewEnvironmentNetworkConfig) {
    this._networkConfig.internalValue = value;
  }
  public resetNetworkConfig() {
    this._networkConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkConfigInput() {
    return this._networkConfig.internalValue;
  }

  // source_config - computed: true, optional: true, required: false
  private _sourceConfig = new Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }
  public putSourceConfig(value: Amplifygen3AppPreviewEnvironmentSourceConfig) {
    this._sourceConfig.internalValue = value;
  }
  public resetSourceConfig() {
    this._sourceConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceConfigInput() {
    return this._sourceConfig.internalValue;
  }

  // waf_log_configs - computed: true, optional: true, required: false
  private _wafLogConfigs = new Amplifygen3AppPreviewEnvironmentWafLogConfigsList(this, "waf_log_configs", false);
  public get wafLogConfigs() {
    return this._wafLogConfigs;
  }
  public putWafLogConfigs(value: Amplifygen3AppPreviewEnvironmentWafLogConfigs[] | cdktn.IResolvable) {
    this._wafLogConfigs.internalValue = value;
  }
  public resetWafLogConfigs() {
    this._wafLogConfigs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get wafLogConfigsInput() {
    return this._wafLogConfigs.internalValue;
  }

  // web - computed: true, optional: true, required: false
  private _web = new Amplifygen3AppPreviewEnvironmentWebOutputReference(this, "web");
  public get web() {
    return this._web;
  }
  public putWeb(value: Amplifygen3AppPreviewEnvironmentWeb) {
    this._web.internalValue = value;
  }
  public resetWeb() {
    this._web.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get webInput() {
    return this._web.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentBackendDatabase {
  /**
  * The number of days to keep database backups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days Amplifygen3App#backup_retention_days}
  */
  readonly backupRetentionDays?: number;
  /**
  * The maximum backend capacity units.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units Amplifygen3App#max_backend_capacity_units}
  */
  readonly maxBackendCapacityUnits?: number;
}

export function amplifygen3AppProductionEnvironmentBackendDatabaseToTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabase | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backup_retention_days: cdktn.numberToTerraform(struct!.backupRetentionDays),
    max_backend_capacity_units: cdktn.numberToTerraform(struct!.maxBackendCapacityUnits),
  }
}


export function amplifygen3AppProductionEnvironmentBackendDatabaseToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabase | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backup_retention_days: {
      value: cdktn.numberToHclTerraform(struct!.backupRetentionDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_backend_capacity_units: {
      value: cdktn.numberToHclTerraform(struct!.maxBackendCapacityUnits),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentBackendDatabaseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentBackendDatabase | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backupRetentionDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.backupRetentionDays = this._backupRetentionDays;
    }
    if (this._maxBackendCapacityUnits !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxBackendCapacityUnits = this._maxBackendCapacityUnits;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentBackendDatabase | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._backupRetentionDays = undefined;
      this._maxBackendCapacityUnits = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._backupRetentionDays = value.backupRetentionDays;
      this._maxBackendCapacityUnits = value.maxBackendCapacityUnits;
    }
  }

  // backup_retention_days - computed: true, optional: true, required: false
  private _backupRetentionDays?: number; 
  public get backupRetentionDays() {
    return this.getNumberAttribute('backup_retention_days');
  }
  public set backupRetentionDays(value: number) {
    this._backupRetentionDays = value;
  }
  public resetBackupRetentionDays() {
    this._backupRetentionDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backupRetentionDaysInput() {
    return this._backupRetentionDays;
  }

  // max_backend_capacity_units - computed: true, optional: true, required: false
  private _maxBackendCapacityUnits?: number; 
  public get maxBackendCapacityUnits() {
    return this.getNumberAttribute('max_backend_capacity_units');
  }
  public set maxBackendCapacityUnits(value: number) {
    this._maxBackendCapacityUnits = value;
  }
  public resetMaxBackendCapacityUnits() {
    this._maxBackendCapacityUnits = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxBackendCapacityUnitsInput() {
    return this._maxBackendCapacityUnits;
  }
}
export interface Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig {
  /**
  * Delivery of database logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
  /**
  * Delivery of database logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config;
}

export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentBackend {
  /**
  * The authentication configuration document.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth Amplifygen3App#auth}
  */
  readonly auth?: string;
  /**
  * Database settings for the environment's backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database Amplifygen3App#database}
  */
  readonly database?: Amplifygen3AppProductionEnvironmentBackendDatabase;
  /**
  * Database log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config Amplifygen3App#database_log_config}
  */
  readonly databaseLogConfig?: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig;
}

export function amplifygen3AppProductionEnvironmentBackendToTerraform(struct?: Amplifygen3AppProductionEnvironmentBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth: cdktn.stringToTerraform(struct!.auth),
    database: amplifygen3AppProductionEnvironmentBackendDatabaseToTerraform(struct!.database),
    database_log_config: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToTerraform(struct!.databaseLogConfig),
  }
}


export function amplifygen3AppProductionEnvironmentBackendToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentBackend | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth: {
      value: cdktn.stringToHclTerraform(struct!.auth),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    database: {
      value: amplifygen3AppProductionEnvironmentBackendDatabaseToHclTerraform(struct!.database),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentBackendDatabase",
    },
    database_log_config: {
      value: amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigToHclTerraform(struct!.databaseLogConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentBackendOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentBackend | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._auth !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth;
    }
    if (this._database?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.database = this._database?.internalValue;
    }
    if (this._databaseLogConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.databaseLogConfig = this._databaseLogConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentBackend | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._auth = undefined;
      this._database.internalValue = undefined;
      this._databaseLogConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._auth = value.auth;
      this._database.internalValue = value.database;
      this._databaseLogConfig.internalValue = value.databaseLogConfig;
    }
  }

  // auth - computed: true, optional: true, required: false
  private _auth?: string; 
  public get auth() {
    return this.getStringAttribute('auth');
  }
  public set auth(value: string) {
    this._auth = value;
  }
  public resetAuth() {
    this._auth = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth;
  }

  // database - computed: true, optional: true, required: false
  private _database = new Amplifygen3AppProductionEnvironmentBackendDatabaseOutputReference(this, "database");
  public get database() {
    return this._database;
  }
  public putDatabase(value: Amplifygen3AppProductionEnvironmentBackendDatabase) {
    this._database.internalValue = value;
  }
  public resetDatabase() {
    this._database.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseInput() {
    return this._database.internalValue;
  }

  // database_log_config - computed: true, optional: true, required: false
  private _databaseLogConfig = new Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference(this, "database_log_config");
  public get databaseLogConfig() {
    return this._databaseLogConfig;
  }
  public putDatabaseLogConfig(value: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig) {
    this._databaseLogConfig.internalValue = value;
  }
  public resetDatabaseLogConfig() {
    this._databaseLogConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseLogConfigInput() {
    return this._databaseLogConfig.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentEnvironmentVariables {
  /**
  * A comment about the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment Amplifygen3App#comment}
  */
  readonly comment?: string;
  /**
  * The name of the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key Amplifygen3App#key}
  */
  readonly key?: string;
  /**
  * Where the environment variable is available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether the value is plaintext or sensitive.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type Amplifygen3App#type}
  */
  readonly type?: string;
  /**
  * The write-only value of the environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value Amplifygen3App#value}
  */
  readonly value?: string;
}

export function amplifygen3AppProductionEnvironmentEnvironmentVariablesToTerraform(struct?: Amplifygen3AppProductionEnvironmentEnvironmentVariables | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    comment: cdktn.stringToTerraform(struct!.comment),
    key: cdktn.stringToTerraform(struct!.key),
    scope: cdktn.stringToTerraform(struct!.scope),
    type: cdktn.stringToTerraform(struct!.type),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function amplifygen3AppProductionEnvironmentEnvironmentVariablesToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentEnvironmentVariables | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    comment: {
      value: cdktn.stringToHclTerraform(struct!.comment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentEnvironmentVariables | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._comment !== undefined) {
      hasAnyValues = true;
      internalValueResult.comment = this._comment;
    }
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentEnvironmentVariables | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._comment = undefined;
      this._key = undefined;
      this._scope = undefined;
      this._type = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._comment = value.comment;
      this._key = value.key;
      this._scope = value.scope;
      this._type = value.type;
      this._value = value.value;
    }
  }

  // comment - computed: true, optional: true, required: false
  private _comment?: string; 
  public get comment() {
    return this.getStringAttribute('comment');
  }
  public set comment(value: string) {
    this._comment = value;
  }
  public resetComment() {
    this._comment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get commentInput() {
    return this._comment;
  }

  // key - computed: true, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // type - computed: true, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class Amplifygen3AppProductionEnvironmentEnvironmentVariablesList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3AppProductionEnvironmentEnvironmentVariables[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference {
    return new Amplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig {
  /**
  * The rollout preset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset Amplifygen3App#preset}
  */
  readonly preset?: string;
}

export function amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    preset: cdktn.stringToTerraform(struct!.preset),
  }
}


export function amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    preset: {
      value: cdktn.stringToHclTerraform(struct!.preset),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._preset !== undefined) {
      hasAnyValues = true;
      internalValueResult.preset = this._preset;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._preset = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._preset = value.preset;
    }
  }

  // preset - computed: true, optional: true, required: false
  private _preset?: string; 
  public get preset() {
    return this.getStringAttribute('preset');
  }
  public set preset(value: string) {
    this._preset = value;
  }
  public resetPreset() {
    this._preset = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get presetInput() {
    return this._preset;
  }
}
export interface Amplifygen3AppProductionEnvironmentGradualRolloutConfig {
  /**
  * A preset gradual rollout strategy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config Amplifygen3App#preset_config}
  */
  readonly presetConfig?: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig;
}

export function amplifygen3AppProductionEnvironmentGradualRolloutConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentGradualRolloutConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    preset_config: amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToTerraform(struct!.presetConfig),
  }
}


export function amplifygen3AppProductionEnvironmentGradualRolloutConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentGradualRolloutConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    preset_config: {
      value: amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigToHclTerraform(struct!.presetConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentGradualRolloutConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._presetConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.presetConfig = this._presetConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentGradualRolloutConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._presetConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._presetConfig.internalValue = value.presetConfig;
    }
  }

  // preset_config - computed: true, optional: true, required: false
  private _presetConfig = new Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference(this, "preset_config");
  public get presetConfig() {
    return this._presetConfig;
  }
  public putPresetConfig(value: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig) {
    this._presetConfig.internalValue = value;
  }
  public resetPresetConfig() {
    this._presetConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get presetConfigInput() {
    return this._presetConfig.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentNetworkConfig {
  /**
  * The ARN of the network connector that builds use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn Amplifygen3App#build_network_connector_arn}
  */
  readonly buildNetworkConnectorArn?: string;
  /**
  * The ARN of the network connector that runtime compute uses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn Amplifygen3App#compute_network_connector_arn}
  */
  readonly computeNetworkConnectorArn?: string;
}

export function amplifygen3AppProductionEnvironmentNetworkConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentNetworkConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    build_network_connector_arn: cdktn.stringToTerraform(struct!.buildNetworkConnectorArn),
    compute_network_connector_arn: cdktn.stringToTerraform(struct!.computeNetworkConnectorArn),
  }
}


export function amplifygen3AppProductionEnvironmentNetworkConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentNetworkConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    build_network_connector_arn: {
      value: cdktn.stringToHclTerraform(struct!.buildNetworkConnectorArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compute_network_connector_arn: {
      value: cdktn.stringToHclTerraform(struct!.computeNetworkConnectorArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentNetworkConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentNetworkConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buildNetworkConnectorArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.buildNetworkConnectorArn = this._buildNetworkConnectorArn;
    }
    if (this._computeNetworkConnectorArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.computeNetworkConnectorArn = this._computeNetworkConnectorArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentNetworkConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buildNetworkConnectorArn = undefined;
      this._computeNetworkConnectorArn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buildNetworkConnectorArn = value.buildNetworkConnectorArn;
      this._computeNetworkConnectorArn = value.computeNetworkConnectorArn;
    }
  }

  // build_network_connector_arn - computed: true, optional: true, required: false
  private _buildNetworkConnectorArn?: string; 
  public get buildNetworkConnectorArn() {
    return this.getStringAttribute('build_network_connector_arn');
  }
  public set buildNetworkConnectorArn(value: string) {
    this._buildNetworkConnectorArn = value;
  }
  public resetBuildNetworkConnectorArn() {
    this._buildNetworkConnectorArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get buildNetworkConnectorArnInput() {
    return this._buildNetworkConnectorArn;
  }

  // compute_network_connector_arn - computed: true, optional: true, required: false
  private _computeNetworkConnectorArn?: string; 
  public get computeNetworkConnectorArn() {
    return this.getStringAttribute('compute_network_connector_arn');
  }
  public set computeNetworkConnectorArn(value: string) {
    this._computeNetworkConnectorArn = value;
  }
  public resetComputeNetworkConnectorArn() {
    this._computeNetworkConnectorArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get computeNetworkConnectorArnInput() {
    return this._computeNetworkConnectorArn;
  }
}
export interface Amplifygen3AppProductionEnvironmentSourceConfigGitSource {
  /**
  * Patterns of the branches that the environment deploys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns Amplifygen3App#branch_match_patterns}
  */
  readonly branchMatchPatterns?: string[];
  /**
  * The Git events that start a deployment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events Amplifygen3App#deployment_trigger_events}
  */
  readonly deploymentTriggerEvents?: string[];
}

export function amplifygen3AppProductionEnvironmentSourceConfigGitSourceToTerraform(struct?: Amplifygen3AppProductionEnvironmentSourceConfigGitSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    branch_match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.branchMatchPatterns),
    deployment_trigger_events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deploymentTriggerEvents),
  }
}


export function amplifygen3AppProductionEnvironmentSourceConfigGitSourceToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentSourceConfigGitSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    branch_match_patterns: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.branchMatchPatterns),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    deployment_trigger_events: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deploymentTriggerEvents),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentSourceConfigGitSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._branchMatchPatterns !== undefined) {
      hasAnyValues = true;
      internalValueResult.branchMatchPatterns = this._branchMatchPatterns;
    }
    if (this._deploymentTriggerEvents !== undefined) {
      hasAnyValues = true;
      internalValueResult.deploymentTriggerEvents = this._deploymentTriggerEvents;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentSourceConfigGitSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._branchMatchPatterns = undefined;
      this._deploymentTriggerEvents = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._branchMatchPatterns = value.branchMatchPatterns;
      this._deploymentTriggerEvents = value.deploymentTriggerEvents;
    }
  }

  // branch_match_patterns - computed: true, optional: true, required: false
  private _branchMatchPatterns?: string[]; 
  public get branchMatchPatterns() {
    return this.getListAttribute('branch_match_patterns');
  }
  public set branchMatchPatterns(value: string[]) {
    this._branchMatchPatterns = value;
  }
  public resetBranchMatchPatterns() {
    this._branchMatchPatterns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get branchMatchPatternsInput() {
    return this._branchMatchPatterns;
  }

  // deployment_trigger_events - computed: true, optional: true, required: false
  private _deploymentTriggerEvents?: string[]; 
  public get deploymentTriggerEvents() {
    return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
  }
  public set deploymentTriggerEvents(value: string[]) {
    this._deploymentTriggerEvents = value;
  }
  public resetDeploymentTriggerEvents() {
    this._deploymentTriggerEvents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deploymentTriggerEventsInput() {
    return this._deploymentTriggerEvents;
  }
}
export interface Amplifygen3AppProductionEnvironmentSourceConfig {
  /**
  * The Git branches the environment deploys from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source Amplifygen3App#git_source}
  */
  readonly gitSource?: Amplifygen3AppProductionEnvironmentSourceConfigGitSource;
}

export function amplifygen3AppProductionEnvironmentSourceConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    git_source: amplifygen3AppProductionEnvironmentSourceConfigGitSourceToTerraform(struct!.gitSource),
  }
}


export function amplifygen3AppProductionEnvironmentSourceConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    git_source: {
      value: amplifygen3AppProductionEnvironmentSourceConfigGitSourceToHclTerraform(struct!.gitSource),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentSourceConfigGitSource",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentSourceConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._gitSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gitSource = this._gitSource?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentSourceConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._gitSource.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._gitSource.internalValue = value.gitSource;
    }
  }

  // git_source - computed: true, optional: true, required: false
  private _gitSource = new Amplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference(this, "git_source");
  public get gitSource() {
    return this._gitSource;
  }
  public putGitSource(value: Amplifygen3AppProductionEnvironmentSourceConfigGitSource) {
    this._gitSource.internalValue = value;
  }
  public resetGitSource() {
    this._gitSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gitSourceInput() {
    return this._gitSource.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig {
  /**
  * The ARN of the log group that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn Amplifygen3App#log_group_arn}
  */
  readonly logGroupArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Which requests to log.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    log_group_arn: cdktn.stringToTerraform(struct!.logGroupArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    scope: cdktn.stringToTerraform(struct!.scope),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    log_group_arn: {
      value: cdktn.stringToHclTerraform(struct!.logGroupArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._logGroupArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.logGroupArn = this._logGroupArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._logGroupArn = undefined;
      this._samplingRate = undefined;
      this._scope = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._logGroupArn = value.logGroupArn;
      this._samplingRate = value.samplingRate;
      this._scope = value.scope;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: true, required: false
  private _logGroupArn?: string; 
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }
  public set logGroupArn(value: string) {
    this._logGroupArn = value;
  }
  public resetLogGroupArn() {
    this._logGroupArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logGroupArnInput() {
    return this._logGroupArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Which requests to log.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope Amplifygen3App#scope}
  */
  readonly scope?: string;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    scope: cdktn.stringToTerraform(struct!.scope),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._scope = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._scope = value.scope;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // scope - computed: true, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentWafLogConfigs {
  /**
  * Delivery of WAF logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig;
  /**
  * Delivery of WAF logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config;
}

export function amplifygen3AppProductionEnvironmentWafLogConfigsToTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppProductionEnvironmentWafLogConfigsToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWafLogConfigs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWafLogConfigsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWafLogConfigs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWafLogConfigs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}

export class Amplifygen3AppProductionEnvironmentWafLogConfigsList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3AppProductionEnvironmentWafLogConfigs[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3AppProductionEnvironmentWafLogConfigsOutputReference {
    return new Amplifygen3AppProductionEnvironmentWafLogConfigsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig {
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // log_group_arn - computed: true, optional: false, required: false
  public get logGroupArn() {
    return this.getStringAttribute('log_group_arn');
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config {
  /**
  * The ARN of the bucket that receives the logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn Amplifygen3App#bucket_arn}
  */
  readonly bucketArn?: string;
  /**
  * The percentage of requests to log, from 0 to 100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate Amplifygen3App#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * Whether delivery is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_arn: {
      value: cdktn.stringToHclTerraform(struct!.bucketArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.samplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    if (this._samplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.samplingRate = this._samplingRate;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
      this._samplingRate = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
      this._samplingRate = value.samplingRate;
      this._status = value.status;
    }
  }

  // bucket_arn - computed: true, optional: true, required: false
  private _bucketArn?: string; 
  public get bucketArn() {
    return this.getStringAttribute('bucket_arn');
  }
  public set bucketArn(value: string) {
    this._bucketArn = value;
  }
  public resetBucketArn() {
    this._bucketArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketArnInput() {
    return this._bucketArn;
  }

  // sampling_rate - computed: true, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentWebAccessLogConfig {
  /**
  * Delivery of access logs to CloudWatch Logs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config Amplifygen3App#cloudwatch_logs_config}
  */
  readonly cloudwatchLogsConfig?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
  /**
  * Delivery of access logs to Amazon S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config Amplifygen3App#s3_config}
  */
  readonly s3Config?: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config;
}

export function amplifygen3AppProductionEnvironmentWebAccessLogConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_logs_config: amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToTerraform(struct!.cloudwatchLogsConfig),
    s3_config: amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToTerraform(struct!.s3Config),
  }
}


export function amplifygen3AppProductionEnvironmentWebAccessLogConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWebAccessLogConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_logs_config: {
      value: amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigToHclTerraform(struct!.cloudwatchLogsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig",
    },
    s3_config: {
      value: amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigToHclTerraform(struct!.s3Config),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWebAccessLogConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
    }
    if (this._s3Config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Config = this._s3Config?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = undefined;
      this._s3Config.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
      this._s3Config.internalValue = value.s3Config;
    }
  }

  // cloudwatch_logs_config - computed: true, optional: true, required: false
  private _cloudwatchLogsConfig = new Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(this, "cloudwatch_logs_config");
  public get cloudwatchLogsConfig() {
    return this._cloudwatchLogsConfig;
  }
  public putCloudwatchLogsConfig(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig) {
    this._cloudwatchLogsConfig.internalValue = value;
  }
  public resetCloudwatchLogsConfig() {
    this._cloudwatchLogsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchLogsConfigInput() {
    return this._cloudwatchLogsConfig.internalValue;
  }

  // s3_config - computed: true, optional: true, required: false
  private _s3Config = new Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference(this, "s3_config");
  public get s3Config() {
    return this._s3Config;
  }
  public putS3Config(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config) {
    this._s3Config.internalValue = value;
  }
  public resetS3Config() {
    this._s3Config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ConfigInput() {
    return this._s3Config.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig {
  /**
  * The routing mode.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode Amplifygen3App#routing_mode}
  */
  readonly routingMode?: string;
}

export function amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    routing_mode: cdktn.stringToTerraform(struct!.routingMode),
  }
}


export function amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    routing_mode: {
      value: cdktn.stringToHclTerraform(struct!.routingMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._routingMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.routingMode = this._routingMode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._routingMode = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._routingMode = value.routingMode;
    }
  }

  // routing_mode - computed: true, optional: true, required: false
  private _routingMode?: string; 
  public get routingMode() {
    return this.getStringAttribute('routing_mode');
  }
  public set routingMode(value: string) {
    this._routingMode = value;
  }
  public resetRoutingMode() {
    this._routingMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get routingModeInput() {
    return this._routingMode;
  }
}
export interface Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig {
  /**
  * The maximum age of the skew protection cookie, in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds Amplifygen3App#cookie_max_age_seconds}
  */
  readonly cookieMaxAgeSeconds?: number;
  /**
  * Whether skew protection is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status Amplifygen3App#status}
  */
  readonly status?: string;
}

export function amplifygen3AppProductionEnvironmentWebSkewProtectionConfigToTerraform(struct?: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cookie_max_age_seconds: cdktn.numberToTerraform(struct!.cookieMaxAgeSeconds),
    status: cdktn.stringToTerraform(struct!.status),
  }
}


export function amplifygen3AppProductionEnvironmentWebSkewProtectionConfigToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cookie_max_age_seconds: {
      value: cdktn.numberToHclTerraform(struct!.cookieMaxAgeSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status: {
      value: cdktn.stringToHclTerraform(struct!.status),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cookieMaxAgeSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.cookieMaxAgeSeconds = this._cookieMaxAgeSeconds;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cookieMaxAgeSeconds = undefined;
      this._status = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cookieMaxAgeSeconds = value.cookieMaxAgeSeconds;
      this._status = value.status;
    }
  }

  // cookie_max_age_seconds - computed: true, optional: true, required: false
  private _cookieMaxAgeSeconds?: number; 
  public get cookieMaxAgeSeconds() {
    return this.getNumberAttribute('cookie_max_age_seconds');
  }
  public set cookieMaxAgeSeconds(value: number) {
    this._cookieMaxAgeSeconds = value;
  }
  public resetCookieMaxAgeSeconds() {
    this._cookieMaxAgeSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cookieMaxAgeSecondsInput() {
    return this._cookieMaxAgeSeconds;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }
}
export interface Amplifygen3AppProductionEnvironmentWeb {
  /**
  * Access log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config Amplifygen3App#access_log_config}
  */
  readonly accessLogConfig?: Amplifygen3AppProductionEnvironmentWebAccessLogConfig;
  /**
  * How the environment alias routes traffic.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config Amplifygen3App#environment_alias_config}
  */
  readonly environmentAliasConfig?: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig;
  /**
  * Skew protection settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config Amplifygen3App#skew_protection_config}
  */
  readonly skewProtectionConfig?: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig;
}

export function amplifygen3AppProductionEnvironmentWebToTerraform(struct?: Amplifygen3AppProductionEnvironmentWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_log_config: amplifygen3AppProductionEnvironmentWebAccessLogConfigToTerraform(struct!.accessLogConfig),
    environment_alias_config: amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToTerraform(struct!.environmentAliasConfig),
    skew_protection_config: amplifygen3AppProductionEnvironmentWebSkewProtectionConfigToTerraform(struct!.skewProtectionConfig),
  }
}


export function amplifygen3AppProductionEnvironmentWebToHclTerraform(struct?: Amplifygen3AppProductionEnvironmentWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_log_config: {
      value: amplifygen3AppProductionEnvironmentWebAccessLogConfigToHclTerraform(struct!.accessLogConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWebAccessLogConfig",
    },
    environment_alias_config: {
      value: amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigToHclTerraform(struct!.environmentAliasConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig",
    },
    skew_protection_config: {
      value: amplifygen3AppProductionEnvironmentWebSkewProtectionConfigToHclTerraform(struct!.skewProtectionConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironmentWeb | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessLogConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessLogConfig = this._accessLogConfig?.internalValue;
    }
    if (this._environmentAliasConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentAliasConfig = this._environmentAliasConfig?.internalValue;
    }
    if (this._skewProtectionConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.skewProtectionConfig = this._skewProtectionConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironmentWeb | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accessLogConfig.internalValue = undefined;
      this._environmentAliasConfig.internalValue = undefined;
      this._skewProtectionConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accessLogConfig.internalValue = value.accessLogConfig;
      this._environmentAliasConfig.internalValue = value.environmentAliasConfig;
      this._skewProtectionConfig.internalValue = value.skewProtectionConfig;
    }
  }

  // access_log_config - computed: true, optional: true, required: false
  private _accessLogConfig = new Amplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference(this, "access_log_config");
  public get accessLogConfig() {
    return this._accessLogConfig;
  }
  public putAccessLogConfig(value: Amplifygen3AppProductionEnvironmentWebAccessLogConfig) {
    this._accessLogConfig.internalValue = value;
  }
  public resetAccessLogConfig() {
    this._accessLogConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessLogConfigInput() {
    return this._accessLogConfig.internalValue;
  }

  // environment_alias_config - computed: true, optional: true, required: false
  private _environmentAliasConfig = new Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference(this, "environment_alias_config");
  public get environmentAliasConfig() {
    return this._environmentAliasConfig;
  }
  public putEnvironmentAliasConfig(value: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig) {
    this._environmentAliasConfig.internalValue = value;
  }
  public resetEnvironmentAliasConfig() {
    this._environmentAliasConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentAliasConfigInput() {
    return this._environmentAliasConfig.internalValue;
  }

  // skew_protection_config - computed: true, optional: true, required: false
  private _skewProtectionConfig = new Amplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference(this, "skew_protection_config");
  public get skewProtectionConfig() {
    return this._skewProtectionConfig;
  }
  public putSkewProtectionConfig(value: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig) {
    this._skewProtectionConfig.internalValue = value;
  }
  public resetSkewProtectionConfig() {
    this._skewProtectionConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get skewProtectionConfigInput() {
    return this._skewProtectionConfig.internalValue;
  }
}
export interface Amplifygen3AppProductionEnvironment {
  /**
  * Backend settings for the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend Amplifygen3App#backend}
  */
  readonly backend?: Amplifygen3AppProductionEnvironmentBackend;
  /**
  * The ARN of the IAM role that the environment's compute assumes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn Amplifygen3App#environment_role_arn}
  */
  readonly environmentRoleArn: string;
  /**
  * SCOPED limits the role with session policies; FULL assumes it with its full permissions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode Amplifygen3App#environment_role_permission_mode}
  */
  readonly environmentRolePermissionMode?: string;
  /**
  * Environment variables for the environment. Changes take effect on the next deployment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables Amplifygen3App#environment_variables}
  */
  readonly environmentVariables?: Amplifygen3AppProductionEnvironmentEnvironmentVariables[] | cdktn.IResolvable;
  /**
  * How deployments roll out to the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config Amplifygen3App#gradual_rollout_config}
  */
  readonly gradualRolloutConfig?: Amplifygen3AppProductionEnvironmentGradualRolloutConfig;
  /**
  * The network connectors that the environment's build and runtime compute use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config Amplifygen3App#network_config}
  */
  readonly networkConfig?: Amplifygen3AppProductionEnvironmentNetworkConfig;
  /**
  * The source configuration of the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config Amplifygen3App#source_config}
  */
  readonly sourceConfig?: Amplifygen3AppProductionEnvironmentSourceConfig;
  /**
  * WAF log delivery settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs Amplifygen3App#waf_log_configs}
  */
  readonly wafLogConfigs?: Amplifygen3AppProductionEnvironmentWafLogConfigs[] | cdktn.IResolvable;
  /**
  * Web hosting settings for the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web Amplifygen3App#web}
  */
  readonly web?: Amplifygen3AppProductionEnvironmentWeb;
}

export function amplifygen3AppProductionEnvironmentToTerraform(struct?: Amplifygen3AppProductionEnvironment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backend: amplifygen3AppProductionEnvironmentBackendToTerraform(struct!.backend),
    environment_role_arn: cdktn.stringToTerraform(struct!.environmentRoleArn),
    environment_role_permission_mode: cdktn.stringToTerraform(struct!.environmentRolePermissionMode),
    environment_variables: cdktn.listMapper(amplifygen3AppProductionEnvironmentEnvironmentVariablesToTerraform, false)(struct!.environmentVariables),
    gradual_rollout_config: amplifygen3AppProductionEnvironmentGradualRolloutConfigToTerraform(struct!.gradualRolloutConfig),
    network_config: amplifygen3AppProductionEnvironmentNetworkConfigToTerraform(struct!.networkConfig),
    source_config: amplifygen3AppProductionEnvironmentSourceConfigToTerraform(struct!.sourceConfig),
    waf_log_configs: cdktn.listMapper(amplifygen3AppProductionEnvironmentWafLogConfigsToTerraform, false)(struct!.wafLogConfigs),
    web: amplifygen3AppProductionEnvironmentWebToTerraform(struct!.web),
  }
}


export function amplifygen3AppProductionEnvironmentToHclTerraform(struct?: Amplifygen3AppProductionEnvironment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backend: {
      value: amplifygen3AppProductionEnvironmentBackendToHclTerraform(struct!.backend),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentBackend",
    },
    environment_role_arn: {
      value: cdktn.stringToHclTerraform(struct!.environmentRoleArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment_role_permission_mode: {
      value: cdktn.stringToHclTerraform(struct!.environmentRolePermissionMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment_variables: {
      value: cdktn.listMapperHcl(amplifygen3AppProductionEnvironmentEnvironmentVariablesToHclTerraform, false)(struct!.environmentVariables),
      isBlock: true,
      type: "list",
      storageClassType: "Amplifygen3AppProductionEnvironmentEnvironmentVariablesList",
    },
    gradual_rollout_config: {
      value: amplifygen3AppProductionEnvironmentGradualRolloutConfigToHclTerraform(struct!.gradualRolloutConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentGradualRolloutConfig",
    },
    network_config: {
      value: amplifygen3AppProductionEnvironmentNetworkConfigToHclTerraform(struct!.networkConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentNetworkConfig",
    },
    source_config: {
      value: amplifygen3AppProductionEnvironmentSourceConfigToHclTerraform(struct!.sourceConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentSourceConfig",
    },
    waf_log_configs: {
      value: cdktn.listMapperHcl(amplifygen3AppProductionEnvironmentWafLogConfigsToHclTerraform, false)(struct!.wafLogConfigs),
      isBlock: true,
      type: "list",
      storageClassType: "Amplifygen3AppProductionEnvironmentWafLogConfigsList",
    },
    web: {
      value: amplifygen3AppProductionEnvironmentWebToHclTerraform(struct!.web),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppProductionEnvironmentWeb",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppProductionEnvironmentOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppProductionEnvironment | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backend?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.backend = this._backend?.internalValue;
    }
    if (this._environmentRoleArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentRoleArn = this._environmentRoleArn;
    }
    if (this._environmentRolePermissionMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentRolePermissionMode = this._environmentRolePermissionMode;
    }
    if (this._environmentVariables?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.environmentVariables = this._environmentVariables?.internalValue;
    }
    if (this._gradualRolloutConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gradualRolloutConfig = this._gradualRolloutConfig?.internalValue;
    }
    if (this._networkConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.networkConfig = this._networkConfig?.internalValue;
    }
    if (this._sourceConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceConfig = this._sourceConfig?.internalValue;
    }
    if (this._wafLogConfigs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.wafLogConfigs = this._wafLogConfigs?.internalValue;
    }
    if (this._web?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.web = this._web?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppProductionEnvironment | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._backend.internalValue = undefined;
      this._environmentRoleArn = undefined;
      this._environmentRolePermissionMode = undefined;
      this._environmentVariables.internalValue = undefined;
      this._gradualRolloutConfig.internalValue = undefined;
      this._networkConfig.internalValue = undefined;
      this._sourceConfig.internalValue = undefined;
      this._wafLogConfigs.internalValue = undefined;
      this._web.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._backend.internalValue = value.backend;
      this._environmentRoleArn = value.environmentRoleArn;
      this._environmentRolePermissionMode = value.environmentRolePermissionMode;
      this._environmentVariables.internalValue = value.environmentVariables;
      this._gradualRolloutConfig.internalValue = value.gradualRolloutConfig;
      this._networkConfig.internalValue = value.networkConfig;
      this._sourceConfig.internalValue = value.sourceConfig;
      this._wafLogConfigs.internalValue = value.wafLogConfigs;
      this._web.internalValue = value.web;
    }
  }

  // backend - computed: true, optional: true, required: false
  private _backend = new Amplifygen3AppProductionEnvironmentBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }
  public putBackend(value: Amplifygen3AppProductionEnvironmentBackend) {
    this._backend.internalValue = value;
  }
  public resetBackend() {
    this._backend.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backendInput() {
    return this._backend.internalValue;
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

  // environment_role_arn - computed: false, optional: false, required: true
  private _environmentRoleArn?: string; 
  public get environmentRoleArn() {
    return this.getStringAttribute('environment_role_arn');
  }
  public set environmentRoleArn(value: string) {
    this._environmentRoleArn = value;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentRoleArnInput() {
    return this._environmentRoleArn;
  }

  // environment_role_permission_mode - computed: true, optional: true, required: false
  private _environmentRolePermissionMode?: string; 
  public get environmentRolePermissionMode() {
    return this.getStringAttribute('environment_role_permission_mode');
  }
  public set environmentRolePermissionMode(value: string) {
    this._environmentRolePermissionMode = value;
  }
  public resetEnvironmentRolePermissionMode() {
    this._environmentRolePermissionMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentRolePermissionModeInput() {
    return this._environmentRolePermissionMode;
  }

  // environment_variables - computed: true, optional: true, required: false
  private _environmentVariables = new Amplifygen3AppProductionEnvironmentEnvironmentVariablesList(this, "environment_variables", false);
  public get environmentVariables() {
    return this._environmentVariables;
  }
  public putEnvironmentVariables(value: Amplifygen3AppProductionEnvironmentEnvironmentVariables[] | cdktn.IResolvable) {
    this._environmentVariables.internalValue = value;
  }
  public resetEnvironmentVariables() {
    this._environmentVariables.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentVariablesInput() {
    return this._environmentVariables.internalValue;
  }

  // gradual_rollout_config - computed: true, optional: true, required: false
  private _gradualRolloutConfig = new Amplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference(this, "gradual_rollout_config");
  public get gradualRolloutConfig() {
    return this._gradualRolloutConfig;
  }
  public putGradualRolloutConfig(value: Amplifygen3AppProductionEnvironmentGradualRolloutConfig) {
    this._gradualRolloutConfig.internalValue = value;
  }
  public resetGradualRolloutConfig() {
    this._gradualRolloutConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gradualRolloutConfigInput() {
    return this._gradualRolloutConfig.internalValue;
  }

  // network_config - computed: true, optional: true, required: false
  private _networkConfig = new Amplifygen3AppProductionEnvironmentNetworkConfigOutputReference(this, "network_config");
  public get networkConfig() {
    return this._networkConfig;
  }
  public putNetworkConfig(value: Amplifygen3AppProductionEnvironmentNetworkConfig) {
    this._networkConfig.internalValue = value;
  }
  public resetNetworkConfig() {
    this._networkConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkConfigInput() {
    return this._networkConfig.internalValue;
  }

  // source_config - computed: true, optional: true, required: false
  private _sourceConfig = new Amplifygen3AppProductionEnvironmentSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }
  public putSourceConfig(value: Amplifygen3AppProductionEnvironmentSourceConfig) {
    this._sourceConfig.internalValue = value;
  }
  public resetSourceConfig() {
    this._sourceConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceConfigInput() {
    return this._sourceConfig.internalValue;
  }

  // waf_log_configs - computed: true, optional: true, required: false
  private _wafLogConfigs = new Amplifygen3AppProductionEnvironmentWafLogConfigsList(this, "waf_log_configs", false);
  public get wafLogConfigs() {
    return this._wafLogConfigs;
  }
  public putWafLogConfigs(value: Amplifygen3AppProductionEnvironmentWafLogConfigs[] | cdktn.IResolvable) {
    this._wafLogConfigs.internalValue = value;
  }
  public resetWafLogConfigs() {
    this._wafLogConfigs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get wafLogConfigsInput() {
    return this._wafLogConfigs.internalValue;
  }

  // web - computed: true, optional: true, required: false
  private _web = new Amplifygen3AppProductionEnvironmentWebOutputReference(this, "web");
  public get web() {
    return this._web;
  }
  public putWeb(value: Amplifygen3AppProductionEnvironmentWeb) {
    this._web.internalValue = value;
  }
  public resetWeb() {
    this._web.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get webInput() {
    return this._web.internalValue;
  }
}
export interface Amplifygen3AppSourceConfigGitHubSource {
  /**
  * The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch Amplifygen3App#production_branch}
  */
  readonly productionBranch?: string;
  /**
  * The URL of the repository.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url Amplifygen3App#repository_url}
  */
  readonly repositoryUrl?: string;
}

export function amplifygen3AppSourceConfigGitHubSourceToTerraform(struct?: Amplifygen3AppSourceConfigGitHubSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    production_branch: cdktn.stringToTerraform(struct!.productionBranch),
    repository_url: cdktn.stringToTerraform(struct!.repositoryUrl),
  }
}


export function amplifygen3AppSourceConfigGitHubSourceToHclTerraform(struct?: Amplifygen3AppSourceConfigGitHubSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    production_branch: {
      value: cdktn.stringToHclTerraform(struct!.productionBranch),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    repository_url: {
      value: cdktn.stringToHclTerraform(struct!.repositoryUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppSourceConfigGitHubSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppSourceConfigGitHubSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._productionBranch !== undefined) {
      hasAnyValues = true;
      internalValueResult.productionBranch = this._productionBranch;
    }
    if (this._repositoryUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.repositoryUrl = this._repositoryUrl;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppSourceConfigGitHubSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._productionBranch = undefined;
      this._repositoryUrl = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._productionBranch = value.productionBranch;
      this._repositoryUrl = value.repositoryUrl;
    }
  }

  // production_branch - computed: true, optional: true, required: false
  private _productionBranch?: string; 
  public get productionBranch() {
    return this.getStringAttribute('production_branch');
  }
  public set productionBranch(value: string) {
    this._productionBranch = value;
  }
  public resetProductionBranch() {
    this._productionBranch = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get productionBranchInput() {
    return this._productionBranch;
  }

  // repository_url - computed: true, optional: true, required: false
  private _repositoryUrl?: string; 
  public get repositoryUrl() {
    return this.getStringAttribute('repository_url');
  }
  public set repositoryUrl(value: string) {
    this._repositoryUrl = value;
  }
  public resetRepositoryUrl() {
    this._repositoryUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get repositoryUrlInput() {
    return this._repositoryUrl;
  }
}
export interface Amplifygen3AppSourceConfigGitLabSource {
  /**
  * The owner of the repository.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner Amplifygen3App#owner}
  */
  readonly owner?: string;
  /**
  * The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch Amplifygen3App#production_branch}
  */
  readonly productionBranch?: string;
  /**
  * The URL of the repository.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url Amplifygen3App#repository_url}
  */
  readonly repositoryUrl?: string;
}

export function amplifygen3AppSourceConfigGitLabSourceToTerraform(struct?: Amplifygen3AppSourceConfigGitLabSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    owner: cdktn.stringToTerraform(struct!.owner),
    production_branch: cdktn.stringToTerraform(struct!.productionBranch),
    repository_url: cdktn.stringToTerraform(struct!.repositoryUrl),
  }
}


export function amplifygen3AppSourceConfigGitLabSourceToHclTerraform(struct?: Amplifygen3AppSourceConfigGitLabSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    owner: {
      value: cdktn.stringToHclTerraform(struct!.owner),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    production_branch: {
      value: cdktn.stringToHclTerraform(struct!.productionBranch),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    repository_url: {
      value: cdktn.stringToHclTerraform(struct!.repositoryUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppSourceConfigGitLabSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppSourceConfigGitLabSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._owner !== undefined) {
      hasAnyValues = true;
      internalValueResult.owner = this._owner;
    }
    if (this._productionBranch !== undefined) {
      hasAnyValues = true;
      internalValueResult.productionBranch = this._productionBranch;
    }
    if (this._repositoryUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.repositoryUrl = this._repositoryUrl;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppSourceConfigGitLabSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._owner = undefined;
      this._productionBranch = undefined;
      this._repositoryUrl = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._owner = value.owner;
      this._productionBranch = value.productionBranch;
      this._repositoryUrl = value.repositoryUrl;
    }
  }

  // owner - computed: true, optional: true, required: false
  private _owner?: string; 
  public get owner() {
    return this.getStringAttribute('owner');
  }
  public set owner(value: string) {
    this._owner = value;
  }
  public resetOwner() {
    this._owner = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ownerInput() {
    return this._owner;
  }

  // production_branch - computed: true, optional: true, required: false
  private _productionBranch?: string; 
  public get productionBranch() {
    return this.getStringAttribute('production_branch');
  }
  public set productionBranch(value: string) {
    this._productionBranch = value;
  }
  public resetProductionBranch() {
    this._productionBranch = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get productionBranchInput() {
    return this._productionBranch;
  }

  // repository_url - computed: true, optional: true, required: false
  private _repositoryUrl?: string; 
  public get repositoryUrl() {
    return this.getStringAttribute('repository_url');
  }
  public set repositoryUrl(value: string) {
    this._repositoryUrl = value;
  }
  public resetRepositoryUrl() {
    this._repositoryUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get repositoryUrlInput() {
    return this._repositoryUrl;
  }
}
export interface Amplifygen3AppSourceConfig {
  /**
  * A GitHub repository source.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source Amplifygen3App#git_hub_source}
  */
  readonly gitHubSource?: Amplifygen3AppSourceConfigGitHubSource;
  /**
  * A GitLab repository source.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source Amplifygen3App#git_lab_source}
  */
  readonly gitLabSource?: Amplifygen3AppSourceConfigGitLabSource;
}

export function amplifygen3AppSourceConfigToTerraform(struct?: Amplifygen3AppSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    git_hub_source: amplifygen3AppSourceConfigGitHubSourceToTerraform(struct!.gitHubSource),
    git_lab_source: amplifygen3AppSourceConfigGitLabSourceToTerraform(struct!.gitLabSource),
  }
}


export function amplifygen3AppSourceConfigToHclTerraform(struct?: Amplifygen3AppSourceConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    git_hub_source: {
      value: amplifygen3AppSourceConfigGitHubSourceToHclTerraform(struct!.gitHubSource),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppSourceConfigGitHubSource",
    },
    git_lab_source: {
      value: amplifygen3AppSourceConfigGitLabSourceToHclTerraform(struct!.gitLabSource),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppSourceConfigGitLabSource",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppSourceConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppSourceConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._gitHubSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gitHubSource = this._gitHubSource?.internalValue;
    }
    if (this._gitLabSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gitLabSource = this._gitLabSource?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppSourceConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._gitHubSource.internalValue = undefined;
      this._gitLabSource.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._gitHubSource.internalValue = value.gitHubSource;
      this._gitLabSource.internalValue = value.gitLabSource;
    }
  }

  // git_hub_source - computed: true, optional: true, required: false
  private _gitHubSource = new Amplifygen3AppSourceConfigGitHubSourceOutputReference(this, "git_hub_source");
  public get gitHubSource() {
    return this._gitHubSource;
  }
  public putGitHubSource(value: Amplifygen3AppSourceConfigGitHubSource) {
    this._gitHubSource.internalValue = value;
  }
  public resetGitHubSource() {
    this._gitHubSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gitHubSourceInput() {
    return this._gitHubSource.internalValue;
  }

  // git_lab_source - computed: true, optional: true, required: false
  private _gitLabSource = new Amplifygen3AppSourceConfigGitLabSourceOutputReference(this, "git_lab_source");
  public get gitLabSource() {
    return this._gitLabSource;
  }
  public putGitLabSource(value: Amplifygen3AppSourceConfigGitLabSource) {
    this._gitLabSource.internalValue = value;
  }
  public resetGitLabSource() {
    this._gitLabSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gitLabSourceInput() {
    return this._gitLabSource.internalValue;
  }
}
export interface Amplifygen3AppTags {
  /**
  * The tag key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key Amplifygen3App#key}
  */
  readonly key?: string;
  /**
  * The tag value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value Amplifygen3App#value}
  */
  readonly value?: string;
}

export function amplifygen3AppTagsToTerraform(struct?: Amplifygen3AppTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function amplifygen3AppTagsToHclTerraform(struct?: Amplifygen3AppTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): Amplifygen3AppTags | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppTags | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._key = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._key = value.key;
      this._value = value.value;
    }
  }

  // key - computed: true, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class Amplifygen3AppTagsList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3AppTags[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3AppTagsOutputReference {
    return new Amplifygen3AppTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3AppWebBuildConfig {
  /**
  * The command that builds the app.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command Amplifygen3App#build_command}
  */
  readonly buildCommand?: string;
  /**
  * The command that installs dependencies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command Amplifygen3App#install_command}
  */
  readonly installCommand?: string;
  /**
  * The directory that the build writes its output to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory Amplifygen3App#output_directory}
  */
  readonly outputDirectory?: string;
  /**
  * The directory, relative to the repository root, that the build runs in.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory Amplifygen3App#root_directory}
  */
  readonly rootDirectory?: string;
}

export function amplifygen3AppWebBuildConfigToTerraform(struct?: Amplifygen3AppWebBuildConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    build_command: cdktn.stringToTerraform(struct!.buildCommand),
    install_command: cdktn.stringToTerraform(struct!.installCommand),
    output_directory: cdktn.stringToTerraform(struct!.outputDirectory),
    root_directory: cdktn.stringToTerraform(struct!.rootDirectory),
  }
}


export function amplifygen3AppWebBuildConfigToHclTerraform(struct?: Amplifygen3AppWebBuildConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    build_command: {
      value: cdktn.stringToHclTerraform(struct!.buildCommand),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    install_command: {
      value: cdktn.stringToHclTerraform(struct!.installCommand),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    output_directory: {
      value: cdktn.stringToHclTerraform(struct!.outputDirectory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    root_directory: {
      value: cdktn.stringToHclTerraform(struct!.rootDirectory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppWebBuildConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppWebBuildConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buildCommand !== undefined) {
      hasAnyValues = true;
      internalValueResult.buildCommand = this._buildCommand;
    }
    if (this._installCommand !== undefined) {
      hasAnyValues = true;
      internalValueResult.installCommand = this._installCommand;
    }
    if (this._outputDirectory !== undefined) {
      hasAnyValues = true;
      internalValueResult.outputDirectory = this._outputDirectory;
    }
    if (this._rootDirectory !== undefined) {
      hasAnyValues = true;
      internalValueResult.rootDirectory = this._rootDirectory;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppWebBuildConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buildCommand = undefined;
      this._installCommand = undefined;
      this._outputDirectory = undefined;
      this._rootDirectory = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buildCommand = value.buildCommand;
      this._installCommand = value.installCommand;
      this._outputDirectory = value.outputDirectory;
      this._rootDirectory = value.rootDirectory;
    }
  }

  // build_command - computed: true, optional: true, required: false
  private _buildCommand?: string; 
  public get buildCommand() {
    return this.getStringAttribute('build_command');
  }
  public set buildCommand(value: string) {
    this._buildCommand = value;
  }
  public resetBuildCommand() {
    this._buildCommand = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get buildCommandInput() {
    return this._buildCommand;
  }

  // install_command - computed: true, optional: true, required: false
  private _installCommand?: string; 
  public get installCommand() {
    return this.getStringAttribute('install_command');
  }
  public set installCommand(value: string) {
    this._installCommand = value;
  }
  public resetInstallCommand() {
    this._installCommand = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get installCommandInput() {
    return this._installCommand;
  }

  // output_directory - computed: true, optional: true, required: false
  private _outputDirectory?: string; 
  public get outputDirectory() {
    return this.getStringAttribute('output_directory');
  }
  public set outputDirectory(value: string) {
    this._outputDirectory = value;
  }
  public resetOutputDirectory() {
    this._outputDirectory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get outputDirectoryInput() {
    return this._outputDirectory;
  }

  // root_directory - computed: true, optional: true, required: false
  private _rootDirectory?: string; 
  public get rootDirectory() {
    return this.getStringAttribute('root_directory');
  }
  public set rootDirectory(value: string) {
    this._rootDirectory = value;
  }
  public resetRootDirectory() {
    this._rootDirectory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rootDirectoryInput() {
    return this._rootDirectory;
  }
}
export interface Amplifygen3AppWeb {
  /**
  * How the app's frontend is built.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config Amplifygen3App#build_config}
  */
  readonly buildConfig?: Amplifygen3AppWebBuildConfig;
}

export function amplifygen3AppWebToTerraform(struct?: Amplifygen3AppWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    build_config: amplifygen3AppWebBuildConfigToTerraform(struct!.buildConfig),
  }
}


export function amplifygen3AppWebToHclTerraform(struct?: Amplifygen3AppWeb | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    build_config: {
      value: amplifygen3AppWebBuildConfigToHclTerraform(struct!.buildConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3AppWebBuildConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3AppWebOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3AppWeb | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buildConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buildConfig = this._buildConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3AppWeb | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buildConfig.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buildConfig.internalValue = value.buildConfig;
    }
  }

  // build_config - computed: true, optional: true, required: false
  private _buildConfig = new Amplifygen3AppWebBuildConfigOutputReference(this, "build_config");
  public get buildConfig() {
    return this._buildConfig;
  }
  public putBuildConfig(value: Amplifygen3AppWebBuildConfig) {
    this._buildConfig.internalValue = value;
  }
  public resetBuildConfig() {
    this._buildConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get buildConfigInput() {
    return this._buildConfig.internalValue;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app awscc_amplifygen3_app}
*/
export class Amplifygen3App extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_amplifygen3_app";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the Amplifygen3App to import
  * @param importFromId The id of the existing Amplifygen3App that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the Amplifygen3App to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_app", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app awscc_amplifygen3_app} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options Amplifygen3AppConfig
  */
  public constructor(scope: Construct, id: string, config: Amplifygen3AppConfig) {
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
    this._appName = config.appName;
    this._backend.internalValue = config.backend;
    this._previewEnvironment.internalValue = config.previewEnvironment;
    this._productionEnvironment.internalValue = config.productionEnvironment;
    this._sourceConfig.internalValue = config.sourceConfig;
    this._tags.internalValue = config.tags;
    this._web.internalValue = config.web;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // app_arn - computed: true, optional: false, required: false
  public get appArn() {
    return this.getStringAttribute('app_arn');
  }

  // app_name - computed: false, optional: false, required: true
  private _appName?: string; 
  public get appName() {
    return this.getStringAttribute('app_name');
  }
  public set appName(value: string) {
    this._appName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get appNameInput() {
    return this._appName;
  }

  // backend - computed: true, optional: true, required: false
  private _backend = new Amplifygen3AppBackendOutputReference(this, "backend");
  public get backend() {
    return this._backend;
  }
  public putBackend(value: Amplifygen3AppBackend) {
    this._backend.internalValue = value;
  }
  public resetBackend() {
    this._backend.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backendInput() {
    return this._backend.internalValue;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // preview_environment - computed: false, optional: false, required: true
  private _previewEnvironment = new Amplifygen3AppPreviewEnvironmentOutputReference(this, "preview_environment");
  public get previewEnvironment() {
    return this._previewEnvironment;
  }
  public putPreviewEnvironment(value: Amplifygen3AppPreviewEnvironment) {
    this._previewEnvironment.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get previewEnvironmentInput() {
    return this._previewEnvironment.internalValue;
  }

  // production_environment - computed: false, optional: false, required: true
  private _productionEnvironment = new Amplifygen3AppProductionEnvironmentOutputReference(this, "production_environment");
  public get productionEnvironment() {
    return this._productionEnvironment;
  }
  public putProductionEnvironment(value: Amplifygen3AppProductionEnvironment) {
    this._productionEnvironment.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get productionEnvironmentInput() {
    return this._productionEnvironment.internalValue;
  }

  // source_config - computed: true, optional: true, required: false
  private _sourceConfig = new Amplifygen3AppSourceConfigOutputReference(this, "source_config");
  public get sourceConfig() {
    return this._sourceConfig;
  }
  public putSourceConfig(value: Amplifygen3AppSourceConfig) {
    this._sourceConfig.internalValue = value;
  }
  public resetSourceConfig() {
    this._sourceConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceConfigInput() {
    return this._sourceConfig.internalValue;
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new Amplifygen3AppTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }
  public putTags(value: Amplifygen3AppTags[] | cdktn.IResolvable) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
  }

  // web - computed: true, optional: true, required: false
  private _web = new Amplifygen3AppWebOutputReference(this, "web");
  public get web() {
    return this._web;
  }
  public putWeb(value: Amplifygen3AppWeb) {
    this._web.internalValue = value;
  }
  public resetWeb() {
    this._web.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get webInput() {
    return this._web.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      app_name: cdktn.stringToTerraform(this._appName),
      backend: amplifygen3AppBackendToTerraform(this._backend.internalValue),
      preview_environment: amplifygen3AppPreviewEnvironmentToTerraform(this._previewEnvironment.internalValue),
      production_environment: amplifygen3AppProductionEnvironmentToTerraform(this._productionEnvironment.internalValue),
      source_config: amplifygen3AppSourceConfigToTerraform(this._sourceConfig.internalValue),
      tags: cdktn.listMapper(amplifygen3AppTagsToTerraform, false)(this._tags.internalValue),
      web: amplifygen3AppWebToTerraform(this._web.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      app_name: {
        value: cdktn.stringToHclTerraform(this._appName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      backend: {
        value: amplifygen3AppBackendToHclTerraform(this._backend.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3AppBackend",
      },
      preview_environment: {
        value: amplifygen3AppPreviewEnvironmentToHclTerraform(this._previewEnvironment.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3AppPreviewEnvironment",
      },
      production_environment: {
        value: amplifygen3AppProductionEnvironmentToHclTerraform(this._productionEnvironment.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3AppProductionEnvironment",
      },
      source_config: {
        value: amplifygen3AppSourceConfigToHclTerraform(this._sourceConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3AppSourceConfig",
      },
      tags: {
        value: cdktn.listMapperHcl(amplifygen3AppTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "Amplifygen3AppTagsList",
      },
      web: {
        value: amplifygen3AppWebToHclTerraform(this._web.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3AppWeb",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
