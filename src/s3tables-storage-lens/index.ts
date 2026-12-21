/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface S3TablesStorageLensConfig extends cdktn.TerraformMetaArguments {
  /**
  * The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}
  */
  readonly advancedMetricsCategories: string[];
  /**
  * Specifies the AWS Organization for an organization-level Storage Lens configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}
  */
  readonly awsOrg?: S3TablesStorageLensAwsOrg;
  /**
  * Specifies where Storage Lens metrics are exported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export S3TablesStorageLens#data_export}
  */
  readonly dataExport?: S3TablesStorageLensDataExport;
  /**
  * Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude S3TablesStorageLens#exclude}
  */
  readonly exclude?: S3TablesStorageLensExclude;
  /**
  * Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#include S3TablesStorageLens#include}
  */
  readonly include?: S3TablesStorageLensInclude;
  /**
  * Indicates whether the Storage Lens configuration is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}
  */
  readonly isEnabled: boolean | cdktn.IResolvable;
  /**
  * The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}
  */
  readonly storageLensConfigurationId: string;
  /**
  * User tags (key-value pairs) to associate with the Storage Lens configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}
  */
  readonly tags?: S3TablesStorageLensTags[] | cdktn.IResolvable;
}
export interface S3TablesStorageLensAwsOrg {
  /**
  * The ARN of the AWS Organization.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}
  */
  readonly arn?: string;
}

export function s3TablesStorageLensAwsOrgToTerraform(struct?: S3TablesStorageLensAwsOrg | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    arn: cdktn.stringToTerraform(struct!.arn),
  }
}


export function s3TablesStorageLensAwsOrgToHclTerraform(struct?: S3TablesStorageLensAwsOrg | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    arn: {
      value: cdktn.stringToHclTerraform(struct!.arn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensAwsOrgOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensAwsOrg | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._arn !== undefined) {
      hasAnyValues = true;
      internalValueResult.arn = this._arn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensAwsOrg | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._arn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._arn = value.arn;
    }
  }

  // arn - computed: true, optional: true, required: false
  private _arn?: string; 
  public get arn() {
    return this.getStringAttribute('arn');
  }
  public set arn(value: string) {
    this._arn = value;
  }
  public resetArn() {
    this._arn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get arnInput() {
    return this._arn;
  }
}
export interface S3TablesStorageLensDataExportCloudwatchMetrics {
  /**
  * Indicates whether CloudWatch publishing is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
}

export function s3TablesStorageLensDataExportCloudwatchMetricsToTerraform(struct?: S3TablesStorageLensDataExportCloudwatchMetrics | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
  }
}


export function s3TablesStorageLensDataExportCloudwatchMetricsToHclTerraform(struct?: S3TablesStorageLensDataExportCloudwatchMetrics | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportCloudwatchMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExportCloudwatchMetrics | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExportCloudwatchMetrics | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }
}
export interface S3TablesStorageLensDataExportS3BucketDestinationEncryption {
  /**
  * ARN of the KMS key to use for encryption
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}
  */
  readonly kmsKeyArn?: string;
  /**
  * Server-side encryption algorithm
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}
  */
  readonly sseAlgorithm?: string;
}

export function s3TablesStorageLensDataExportS3BucketDestinationEncryptionToTerraform(struct?: S3TablesStorageLensDataExportS3BucketDestinationEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
    sse_algorithm: cdktn.stringToTerraform(struct!.sseAlgorithm),
  }
}


export function s3TablesStorageLensDataExportS3BucketDestinationEncryptionToHclTerraform(struct?: S3TablesStorageLensDataExportS3BucketDestinationEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    kms_key_arn: {
      value: cdktn.stringToHclTerraform(struct!.kmsKeyArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sse_algorithm: {
      value: cdktn.stringToHclTerraform(struct!.sseAlgorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExportS3BucketDestinationEncryption | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._kmsKeyArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.kmsKeyArn = this._kmsKeyArn;
    }
    if (this._sseAlgorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.sseAlgorithm = this._sseAlgorithm;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExportS3BucketDestinationEncryption | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._kmsKeyArn = undefined;
      this._sseAlgorithm = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._kmsKeyArn = value.kmsKeyArn;
      this._sseAlgorithm = value.sseAlgorithm;
    }
  }

  // kms_key_arn - computed: true, optional: true, required: false
  private _kmsKeyArn?: string; 
  public get kmsKeyArn() {
    return this.getStringAttribute('kms_key_arn');
  }
  public set kmsKeyArn(value: string) {
    this._kmsKeyArn = value;
  }
  public resetKmsKeyArn() {
    this._kmsKeyArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kmsKeyArnInput() {
    return this._kmsKeyArn;
  }

  // sse_algorithm - computed: true, optional: true, required: false
  private _sseAlgorithm?: string; 
  public get sseAlgorithm() {
    return this.getStringAttribute('sse_algorithm');
  }
  public set sseAlgorithm(value: string) {
    this._sseAlgorithm = value;
  }
  public resetSseAlgorithm() {
    this._sseAlgorithm = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sseAlgorithmInput() {
    return this._sseAlgorithm;
  }
}
export interface S3TablesStorageLensDataExportS3BucketDestination {
  /**
  * The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id S3TablesStorageLens#account_id}
  */
  readonly accountId?: string;
  /**
  * The ARN of the destination bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}
  */
  readonly arn?: string;
  /**
  * Specifies encryption settings for an export destination
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}
  */
  readonly encryption?: S3TablesStorageLensDataExportS3BucketDestinationEncryption;
  /**
  * The export format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#format S3TablesStorageLens#format}
  */
  readonly format?: string;
  /**
  * The schema version of the export file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version S3TablesStorageLens#output_schema_version}
  */
  readonly outputSchemaVersion?: string;
  /**
  * The prefix under which the export is written.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix S3TablesStorageLens#prefix}
  */
  readonly prefix?: string;
}

export function s3TablesStorageLensDataExportS3BucketDestinationToTerraform(struct?: S3TablesStorageLensDataExportS3BucketDestination | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_id: cdktn.stringToTerraform(struct!.accountId),
    arn: cdktn.stringToTerraform(struct!.arn),
    encryption: s3TablesStorageLensDataExportS3BucketDestinationEncryptionToTerraform(struct!.encryption),
    format: cdktn.stringToTerraform(struct!.format),
    output_schema_version: cdktn.stringToTerraform(struct!.outputSchemaVersion),
    prefix: cdktn.stringToTerraform(struct!.prefix),
  }
}


export function s3TablesStorageLensDataExportS3BucketDestinationToHclTerraform(struct?: S3TablesStorageLensDataExportS3BucketDestination | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_id: {
      value: cdktn.stringToHclTerraform(struct!.accountId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    arn: {
      value: cdktn.stringToHclTerraform(struct!.arn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    encryption: {
      value: s3TablesStorageLensDataExportS3BucketDestinationEncryptionToHclTerraform(struct!.encryption),
      isBlock: true,
      type: "struct",
      storageClassType: "S3TablesStorageLensDataExportS3BucketDestinationEncryption",
    },
    format: {
      value: cdktn.stringToHclTerraform(struct!.format),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    output_schema_version: {
      value: cdktn.stringToHclTerraform(struct!.outputSchemaVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    prefix: {
      value: cdktn.stringToHclTerraform(struct!.prefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportS3BucketDestinationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExportS3BucketDestination | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountId = this._accountId;
    }
    if (this._arn !== undefined) {
      hasAnyValues = true;
      internalValueResult.arn = this._arn;
    }
    if (this._encryption?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.encryption = this._encryption?.internalValue;
    }
    if (this._format !== undefined) {
      hasAnyValues = true;
      internalValueResult.format = this._format;
    }
    if (this._outputSchemaVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.outputSchemaVersion = this._outputSchemaVersion;
    }
    if (this._prefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.prefix = this._prefix;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExportS3BucketDestination | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accountId = undefined;
      this._arn = undefined;
      this._encryption.internalValue = undefined;
      this._format = undefined;
      this._outputSchemaVersion = undefined;
      this._prefix = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accountId = value.accountId;
      this._arn = value.arn;
      this._encryption.internalValue = value.encryption;
      this._format = value.format;
      this._outputSchemaVersion = value.outputSchemaVersion;
      this._prefix = value.prefix;
    }
  }

  // account_id - computed: true, optional: true, required: false
  private _accountId?: string; 
  public get accountId() {
    return this.getStringAttribute('account_id');
  }
  public set accountId(value: string) {
    this._accountId = value;
  }
  public resetAccountId() {
    this._accountId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdInput() {
    return this._accountId;
  }

  // arn - computed: true, optional: true, required: false
  private _arn?: string; 
  public get arn() {
    return this.getStringAttribute('arn');
  }
  public set arn(value: string) {
    this._arn = value;
  }
  public resetArn() {
    this._arn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get arnInput() {
    return this._arn;
  }

  // encryption - computed: true, optional: true, required: false
  private _encryption = new S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference(this, "encryption");
  public get encryption() {
    return this._encryption;
  }
  public putEncryption(value: S3TablesStorageLensDataExportS3BucketDestinationEncryption) {
    this._encryption.internalValue = value;
  }
  public resetEncryption() {
    this._encryption.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encryptionInput() {
    return this._encryption.internalValue;
  }

  // format - computed: true, optional: true, required: false
  private _format?: string; 
  public get format() {
    return this.getStringAttribute('format');
  }
  public set format(value: string) {
    this._format = value;
  }
  public resetFormat() {
    this._format = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formatInput() {
    return this._format;
  }

  // output_schema_version - computed: true, optional: true, required: false
  private _outputSchemaVersion?: string; 
  public get outputSchemaVersion() {
    return this.getStringAttribute('output_schema_version');
  }
  public set outputSchemaVersion(value: string) {
    this._outputSchemaVersion = value;
  }
  public resetOutputSchemaVersion() {
    this._outputSchemaVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get outputSchemaVersionInput() {
    return this._outputSchemaVersion;
  }

  // prefix - computed: true, optional: true, required: false
  private _prefix?: string; 
  public get prefix() {
    return this.getStringAttribute('prefix');
  }
  public set prefix(value: string) {
    this._prefix = value;
  }
  public resetPrefix() {
    this._prefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get prefixInput() {
    return this._prefix;
  }
}
export interface S3TablesStorageLensDataExportStorageLensTableDestinationEncryption {
  /**
  * ARN of the KMS key to use for encryption
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}
  */
  readonly kmsKeyArn?: string;
  /**
  * Server-side encryption algorithm
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}
  */
  readonly sseAlgorithm?: string;
}

export function s3TablesStorageLensDataExportStorageLensTableDestinationEncryptionToTerraform(struct?: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
    sse_algorithm: cdktn.stringToTerraform(struct!.sseAlgorithm),
  }
}


export function s3TablesStorageLensDataExportStorageLensTableDestinationEncryptionToHclTerraform(struct?: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    kms_key_arn: {
      value: cdktn.stringToHclTerraform(struct!.kmsKeyArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sse_algorithm: {
      value: cdktn.stringToHclTerraform(struct!.sseAlgorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExportStorageLensTableDestinationEncryption | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._kmsKeyArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.kmsKeyArn = this._kmsKeyArn;
    }
    if (this._sseAlgorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.sseAlgorithm = this._sseAlgorithm;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._kmsKeyArn = undefined;
      this._sseAlgorithm = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._kmsKeyArn = value.kmsKeyArn;
      this._sseAlgorithm = value.sseAlgorithm;
    }
  }

  // kms_key_arn - computed: true, optional: true, required: false
  private _kmsKeyArn?: string; 
  public get kmsKeyArn() {
    return this.getStringAttribute('kms_key_arn');
  }
  public set kmsKeyArn(value: string) {
    this._kmsKeyArn = value;
  }
  public resetKmsKeyArn() {
    this._kmsKeyArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kmsKeyArnInput() {
    return this._kmsKeyArn;
  }

  // sse_algorithm - computed: true, optional: true, required: false
  private _sseAlgorithm?: string; 
  public get sseAlgorithm() {
    return this.getStringAttribute('sse_algorithm');
  }
  public set sseAlgorithm(value: string) {
    this._sseAlgorithm = value;
  }
  public resetSseAlgorithm() {
    this._sseAlgorithm = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sseAlgorithmInput() {
    return this._sseAlgorithm;
  }
}
export interface S3TablesStorageLensDataExportStorageLensTableDestination {
  /**
  * Specifies encryption settings for an export destination
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}
  */
  readonly encryption?: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption;
  /**
  * Indicates whether the S3 Tables export is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
}

export function s3TablesStorageLensDataExportStorageLensTableDestinationToTerraform(struct?: S3TablesStorageLensDataExportStorageLensTableDestination | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    encryption: s3TablesStorageLensDataExportStorageLensTableDestinationEncryptionToTerraform(struct!.encryption),
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
  }
}


export function s3TablesStorageLensDataExportStorageLensTableDestinationToHclTerraform(struct?: S3TablesStorageLensDataExportStorageLensTableDestination | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    encryption: {
      value: s3TablesStorageLensDataExportStorageLensTableDestinationEncryptionToHclTerraform(struct!.encryption),
      isBlock: true,
      type: "struct",
      storageClassType: "S3TablesStorageLensDataExportStorageLensTableDestinationEncryption",
    },
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExportStorageLensTableDestination | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._encryption?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.encryption = this._encryption?.internalValue;
    }
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExportStorageLensTableDestination | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._encryption.internalValue = undefined;
      this._isEnabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._encryption.internalValue = value.encryption;
      this._isEnabled = value.isEnabled;
    }
  }

  // encryption - computed: true, optional: true, required: false
  private _encryption = new S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference(this, "encryption");
  public get encryption() {
    return this._encryption;
  }
  public putEncryption(value: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption) {
    this._encryption.internalValue = value;
  }
  public resetEncryption() {
    this._encryption.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encryptionInput() {
    return this._encryption.internalValue;
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }
}
export interface S3TablesStorageLensDataExport {
  /**
  * Specifies whether Storage Lens metrics are published to CloudWatch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics S3TablesStorageLens#cloudwatch_metrics}
  */
  readonly cloudwatchMetrics?: S3TablesStorageLensDataExportCloudwatchMetrics;
  /**
  * Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination S3TablesStorageLens#s3_bucket_destination}
  */
  readonly s3BucketDestination?: S3TablesStorageLensDataExportS3BucketDestination;
  /**
  * Specifies whether Storage Lens metrics are exported to S3 Tables in the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination S3TablesStorageLens#storage_lens_table_destination}
  */
  readonly storageLensTableDestination?: S3TablesStorageLensDataExportStorageLensTableDestination;
}

export function s3TablesStorageLensDataExportToTerraform(struct?: S3TablesStorageLensDataExport | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloudwatch_metrics: s3TablesStorageLensDataExportCloudwatchMetricsToTerraform(struct!.cloudwatchMetrics),
    s3_bucket_destination: s3TablesStorageLensDataExportS3BucketDestinationToTerraform(struct!.s3BucketDestination),
    storage_lens_table_destination: s3TablesStorageLensDataExportStorageLensTableDestinationToTerraform(struct!.storageLensTableDestination),
  }
}


export function s3TablesStorageLensDataExportToHclTerraform(struct?: S3TablesStorageLensDataExport | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloudwatch_metrics: {
      value: s3TablesStorageLensDataExportCloudwatchMetricsToHclTerraform(struct!.cloudwatchMetrics),
      isBlock: true,
      type: "struct",
      storageClassType: "S3TablesStorageLensDataExportCloudwatchMetrics",
    },
    s3_bucket_destination: {
      value: s3TablesStorageLensDataExportS3BucketDestinationToHclTerraform(struct!.s3BucketDestination),
      isBlock: true,
      type: "struct",
      storageClassType: "S3TablesStorageLensDataExportS3BucketDestination",
    },
    storage_lens_table_destination: {
      value: s3TablesStorageLensDataExportStorageLensTableDestinationToHclTerraform(struct!.storageLensTableDestination),
      isBlock: true,
      type: "struct",
      storageClassType: "S3TablesStorageLensDataExportStorageLensTableDestination",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensDataExportOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensDataExport | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudwatchMetrics?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudwatchMetrics = this._cloudwatchMetrics?.internalValue;
    }
    if (this._s3BucketDestination?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3BucketDestination = this._s3BucketDestination?.internalValue;
    }
    if (this._storageLensTableDestination?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageLensTableDestination = this._storageLensTableDestination?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensDataExport | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudwatchMetrics.internalValue = undefined;
      this._s3BucketDestination.internalValue = undefined;
      this._storageLensTableDestination.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudwatchMetrics.internalValue = value.cloudwatchMetrics;
      this._s3BucketDestination.internalValue = value.s3BucketDestination;
      this._storageLensTableDestination.internalValue = value.storageLensTableDestination;
    }
  }

  // cloudwatch_metrics - computed: true, optional: true, required: false
  private _cloudwatchMetrics = new S3TablesStorageLensDataExportCloudwatchMetricsOutputReference(this, "cloudwatch_metrics");
  public get cloudwatchMetrics() {
    return this._cloudwatchMetrics;
  }
  public putCloudwatchMetrics(value: S3TablesStorageLensDataExportCloudwatchMetrics) {
    this._cloudwatchMetrics.internalValue = value;
  }
  public resetCloudwatchMetrics() {
    this._cloudwatchMetrics.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudwatchMetricsInput() {
    return this._cloudwatchMetrics.internalValue;
  }

  // s3_bucket_destination - computed: true, optional: true, required: false
  private _s3BucketDestination = new S3TablesStorageLensDataExportS3BucketDestinationOutputReference(this, "s3_bucket_destination");
  public get s3BucketDestination() {
    return this._s3BucketDestination;
  }
  public putS3BucketDestination(value: S3TablesStorageLensDataExportS3BucketDestination) {
    this._s3BucketDestination.internalValue = value;
  }
  public resetS3BucketDestination() {
    this._s3BucketDestination.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3BucketDestinationInput() {
    return this._s3BucketDestination.internalValue;
  }

  // storage_lens_table_destination - computed: true, optional: true, required: false
  private _storageLensTableDestination = new S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference(this, "storage_lens_table_destination");
  public get storageLensTableDestination() {
    return this._storageLensTableDestination;
  }
  public putStorageLensTableDestination(value: S3TablesStorageLensDataExportStorageLensTableDestination) {
    this._storageLensTableDestination.internalValue = value;
  }
  public resetStorageLensTableDestination() {
    this._storageLensTableDestination.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get storageLensTableDestinationInput() {
    return this._storageLensTableDestination.internalValue;
  }
}
export interface S3TablesStorageLensExclude {
  /**
  * The list of AWS Regions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}
  */
  readonly regions?: string[];
  /**
  * The list of table bucket ARNs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}
  */
  readonly tableBuckets?: string[];
}

export function s3TablesStorageLensExcludeToTerraform(struct?: S3TablesStorageLensExclude | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    regions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.regions),
    table_buckets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tableBuckets),
  }
}


export function s3TablesStorageLensExcludeToHclTerraform(struct?: S3TablesStorageLensExclude | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    regions: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.regions),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    table_buckets: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tableBuckets),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensExcludeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensExclude | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._regions !== undefined) {
      hasAnyValues = true;
      internalValueResult.regions = this._regions;
    }
    if (this._tableBuckets !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableBuckets = this._tableBuckets;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensExclude | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._regions = undefined;
      this._tableBuckets = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._regions = value.regions;
      this._tableBuckets = value.tableBuckets;
    }
  }

  // regions - computed: true, optional: true, required: false
  private _regions?: string[]; 
  public get regions() {
    return cdktn.Fn.tolist(this.getListAttribute('regions'));
  }
  public set regions(value: string[]) {
    this._regions = value;
  }
  public resetRegions() {
    this._regions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionsInput() {
    return this._regions;
  }

  // table_buckets - computed: true, optional: true, required: false
  private _tableBuckets?: string[]; 
  public get tableBuckets() {
    return cdktn.Fn.tolist(this.getListAttribute('table_buckets'));
  }
  public set tableBuckets(value: string[]) {
    this._tableBuckets = value;
  }
  public resetTableBuckets() {
    this._tableBuckets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tableBucketsInput() {
    return this._tableBuckets;
  }
}
export interface S3TablesStorageLensInclude {
  /**
  * The list of AWS Regions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}
  */
  readonly regions?: string[];
  /**
  * The list of table bucket ARNs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}
  */
  readonly tableBuckets?: string[];
}

export function s3TablesStorageLensIncludeToTerraform(struct?: S3TablesStorageLensInclude | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    regions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.regions),
    table_buckets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tableBuckets),
  }
}


export function s3TablesStorageLensIncludeToHclTerraform(struct?: S3TablesStorageLensInclude | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    regions: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.regions),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    table_buckets: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tableBuckets),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class S3TablesStorageLensIncludeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): S3TablesStorageLensInclude | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._regions !== undefined) {
      hasAnyValues = true;
      internalValueResult.regions = this._regions;
    }
    if (this._tableBuckets !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableBuckets = this._tableBuckets;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: S3TablesStorageLensInclude | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._regions = undefined;
      this._tableBuckets = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._regions = value.regions;
      this._tableBuckets = value.tableBuckets;
    }
  }

  // regions - computed: true, optional: true, required: false
  private _regions?: string[]; 
  public get regions() {
    return cdktn.Fn.tolist(this.getListAttribute('regions'));
  }
  public set regions(value: string[]) {
    this._regions = value;
  }
  public resetRegions() {
    this._regions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionsInput() {
    return this._regions;
  }

  // table_buckets - computed: true, optional: true, required: false
  private _tableBuckets?: string[]; 
  public get tableBuckets() {
    return cdktn.Fn.tolist(this.getListAttribute('table_buckets'));
  }
  public set tableBuckets(value: string[]) {
    this._tableBuckets = value;
  }
  public resetTableBuckets() {
    this._tableBuckets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tableBucketsInput() {
    return this._tableBuckets;
  }
}
export interface S3TablesStorageLensTags {
  /**
  * Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#key S3TablesStorageLens#key}
  */
  readonly key?: string;
  /**
  * Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#value S3TablesStorageLens#value}
  */
  readonly value?: string;
}

export function s3TablesStorageLensTagsToTerraform(struct?: S3TablesStorageLensTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function s3TablesStorageLensTagsToHclTerraform(struct?: S3TablesStorageLensTags | cdktn.IResolvable): any {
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

export class S3TablesStorageLensTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): S3TablesStorageLensTags | cdktn.IResolvable | undefined {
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

  public set internalValue(value: S3TablesStorageLensTags | cdktn.IResolvable | undefined) {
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

export class S3TablesStorageLensTagsList extends cdktn.ComplexList {
  public internalValue? : S3TablesStorageLensTags[] | cdktn.IResolvable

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
  public get(index: number): S3TablesStorageLensTagsOutputReference {
    return new S3TablesStorageLensTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens}
*/
export class S3TablesStorageLens extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_s3tables_storage_lens";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the S3TablesStorageLens to import
  * @param importFromId The id of the existing S3TablesStorageLens that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the S3TablesStorageLens to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_s3tables_storage_lens", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options S3TablesStorageLensConfig
  */
  public constructor(scope: Construct, id: string, config: S3TablesStorageLensConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_s3tables_storage_lens',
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
    this._advancedMetricsCategories = config.advancedMetricsCategories;
    this._awsOrg.internalValue = config.awsOrg;
    this._dataExport.internalValue = config.dataExport;
    this._exclude.internalValue = config.exclude;
    this._include.internalValue = config.include;
    this._isEnabled = config.isEnabled;
    this._storageLensConfigurationId = config.storageLensConfigurationId;
    this._tags.internalValue = config.tags;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // advanced_metrics_categories - computed: false, optional: false, required: true
  private _advancedMetricsCategories?: string[]; 
  public get advancedMetricsCategories() {
    return cdktn.Fn.tolist(this.getListAttribute('advanced_metrics_categories'));
  }
  public set advancedMetricsCategories(value: string[]) {
    this._advancedMetricsCategories = value;
  }
  // Temporarily expose input value. Use with caution.
  public get advancedMetricsCategoriesInput() {
    return this._advancedMetricsCategories;
  }

  // aws_org - computed: true, optional: true, required: false
  private _awsOrg = new S3TablesStorageLensAwsOrgOutputReference(this, "aws_org");
  public get awsOrg() {
    return this._awsOrg;
  }
  public putAwsOrg(value: S3TablesStorageLensAwsOrg) {
    this._awsOrg.internalValue = value;
  }
  public resetAwsOrg() {
    this._awsOrg.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsOrgInput() {
    return this._awsOrg.internalValue;
  }

  // data_export - computed: true, optional: true, required: false
  private _dataExport = new S3TablesStorageLensDataExportOutputReference(this, "data_export");
  public get dataExport() {
    return this._dataExport;
  }
  public putDataExport(value: S3TablesStorageLensDataExport) {
    this._dataExport.internalValue = value;
  }
  public resetDataExport() {
    this._dataExport.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataExportInput() {
    return this._dataExport.internalValue;
  }

  // exclude - computed: true, optional: true, required: false
  private _exclude = new S3TablesStorageLensExcludeOutputReference(this, "exclude");
  public get exclude() {
    return this._exclude;
  }
  public putExclude(value: S3TablesStorageLensExclude) {
    this._exclude.internalValue = value;
  }
  public resetExclude() {
    this._exclude.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get excludeInput() {
    return this._exclude.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // include - computed: true, optional: true, required: false
  private _include = new S3TablesStorageLensIncludeOutputReference(this, "include");
  public get include() {
    return this._include;
  }
  public putInclude(value: S3TablesStorageLensInclude) {
    this._include.internalValue = value;
  }
  public resetInclude() {
    this._include.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeInput() {
    return this._include.internalValue;
  }

  // is_enabled - computed: false, optional: false, required: true
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // storage_lens_arn - computed: true, optional: false, required: false
  public get storageLensArn() {
    return this.getStringAttribute('storage_lens_arn');
  }

  // storage_lens_configuration_id - computed: false, optional: false, required: true
  private _storageLensConfigurationId?: string; 
  public get storageLensConfigurationId() {
    return this.getStringAttribute('storage_lens_configuration_id');
  }
  public set storageLensConfigurationId(value: string) {
    this._storageLensConfigurationId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageLensConfigurationIdInput() {
    return this._storageLensConfigurationId;
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new S3TablesStorageLensTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }
  public putTags(value: S3TablesStorageLensTags[] | cdktn.IResolvable) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      advanced_metrics_categories: cdktn.listMapper(cdktn.stringToTerraform, false)(this._advancedMetricsCategories),
      aws_org: s3TablesStorageLensAwsOrgToTerraform(this._awsOrg.internalValue),
      data_export: s3TablesStorageLensDataExportToTerraform(this._dataExport.internalValue),
      exclude: s3TablesStorageLensExcludeToTerraform(this._exclude.internalValue),
      include: s3TablesStorageLensIncludeToTerraform(this._include.internalValue),
      is_enabled: cdktn.booleanToTerraform(this._isEnabled),
      storage_lens_configuration_id: cdktn.stringToTerraform(this._storageLensConfigurationId),
      tags: cdktn.listMapper(s3TablesStorageLensTagsToTerraform, false)(this._tags.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      advanced_metrics_categories: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._advancedMetricsCategories),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      aws_org: {
        value: s3TablesStorageLensAwsOrgToHclTerraform(this._awsOrg.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "S3TablesStorageLensAwsOrg",
      },
      data_export: {
        value: s3TablesStorageLensDataExportToHclTerraform(this._dataExport.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "S3TablesStorageLensDataExport",
      },
      exclude: {
        value: s3TablesStorageLensExcludeToHclTerraform(this._exclude.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "S3TablesStorageLensExclude",
      },
      include: {
        value: s3TablesStorageLensIncludeToHclTerraform(this._include.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "S3TablesStorageLensInclude",
      },
      is_enabled: {
        value: cdktn.booleanToHclTerraform(this._isEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      storage_lens_configuration_id: {
        value: cdktn.stringToHclTerraform(this._storageLensConfigurationId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.listMapperHcl(s3TablesStorageLensTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "S3TablesStorageLensTagsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
