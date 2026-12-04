/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface RedshiftserverlessExpressConfigurationConfig extends cdktn.TerraformMetaArguments {
  /**
  * An array of parameters to set for advanced control over a database. The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters RedshiftserverlessExpressConfiguration#config_parameters}
  */
  readonly configParameters?: RedshiftserverlessExpressConfigurationConfigParameters[] | cdktn.IResolvable;
  /**
  * The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration RedshiftserverlessExpressConfiguration#logging_configuration}
  */
  readonly loggingConfiguration?: RedshiftserverlessExpressConfigurationLoggingConfiguration;
  /**
  * The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity RedshiftserverlessExpressConfiguration#max_capacity}
  */
  readonly maxCapacity?: number;
}
export interface RedshiftserverlessExpressConfigurationConfigParameters {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key RedshiftserverlessExpressConfiguration#parameter_key}
  */
  readonly parameterKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value RedshiftserverlessExpressConfiguration#parameter_value}
  */
  readonly parameterValue?: string;
}

export function redshiftserverlessExpressConfigurationConfigParametersToTerraform(struct?: RedshiftserverlessExpressConfigurationConfigParameters | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    parameter_key: cdktn.stringToTerraform(struct!.parameterKey),
    parameter_value: cdktn.stringToTerraform(struct!.parameterValue),
  }
}


export function redshiftserverlessExpressConfigurationConfigParametersToHclTerraform(struct?: RedshiftserverlessExpressConfigurationConfigParameters | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    parameter_key: {
      value: cdktn.stringToHclTerraform(struct!.parameterKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    parameter_value: {
      value: cdktn.stringToHclTerraform(struct!.parameterValue),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RedshiftserverlessExpressConfigurationConfigParametersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): RedshiftserverlessExpressConfigurationConfigParameters | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._parameterKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.parameterKey = this._parameterKey;
    }
    if (this._parameterValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.parameterValue = this._parameterValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RedshiftserverlessExpressConfigurationConfigParameters | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._parameterKey = undefined;
      this._parameterValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._parameterKey = value.parameterKey;
      this._parameterValue = value.parameterValue;
    }
  }

  // parameter_key - computed: true, optional: true, required: false
  private _parameterKey?: string; 
  public get parameterKey() {
    return this.getStringAttribute('parameter_key');
  }
  public set parameterKey(value: string) {
    this._parameterKey = value;
  }
  public resetParameterKey() {
    this._parameterKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get parameterKeyInput() {
    return this._parameterKey;
  }

  // parameter_value - computed: true, optional: true, required: false
  private _parameterValue?: string; 
  public get parameterValue() {
    return this.getStringAttribute('parameter_value');
  }
  public set parameterValue(value: string) {
    this._parameterValue = value;
  }
  public resetParameterValue() {
    this._parameterValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get parameterValueInput() {
    return this._parameterValue;
  }
}

export class RedshiftserverlessExpressConfigurationConfigParametersList extends cdktn.ComplexList {
  public internalValue? : RedshiftserverlessExpressConfigurationConfigParameters[] | cdktn.IResolvable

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
  public get(index: number): RedshiftserverlessExpressConfigurationConfigParametersOutputReference {
    return new RedshiftserverlessExpressConfigurationConfigParametersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface RedshiftserverlessExpressConfigurationEndpoint {
}

export function redshiftserverlessExpressConfigurationEndpointToTerraform(struct?: RedshiftserverlessExpressConfigurationEndpoint): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function redshiftserverlessExpressConfigurationEndpointToHclTerraform(struct?: RedshiftserverlessExpressConfigurationEndpoint): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class RedshiftserverlessExpressConfigurationEndpointOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RedshiftserverlessExpressConfigurationEndpoint | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RedshiftserverlessExpressConfigurationEndpoint | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // address - computed: true, optional: false, required: false
  public get address() {
    return this.getStringAttribute('address');
  }

  // port - computed: true, optional: false, required: false
  public get port() {
    return this.getNumberAttribute('port');
  }
}
export interface RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus {
}

export function redshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusToTerraform(struct?: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function redshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusToHclTerraform(struct?: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // enabled_all - computed: true, optional: false, required: false
  public get enabledAll() {
    return this.getBooleanAttribute('enabled_all');
  }

  // last_ingestion_times - computed: true, optional: false, required: false
  private _lastIngestionTimes = new cdktn.StringMap(this, "last_ingestion_times");
  public get lastIngestionTimes() {
    return this._lastIngestionTimes;
  }

  // s3_table_namespace - computed: true, optional: false, required: false
  public get s3TableNamespace() {
    return this.getStringAttribute('s3_table_namespace');
  }

  // s3_tables - computed: true, optional: false, required: false
  public get s3Tables() {
    return this.getListAttribute('s3_tables');
  }
}
export interface RedshiftserverlessExpressConfigurationLoggingConfiguration {
  /**
  * The destination type for log publishing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_destination_type RedshiftserverlessExpressConfiguration#log_destination_type}
  */
  readonly logDestinationType?: string;
  /**
  * The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_exports RedshiftserverlessExpressConfiguration#log_exports}
  */
  readonly logExports?: string[];
  /**
  * Whether to enable or disable S3 Tables log publishing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_action RedshiftserverlessExpressConfiguration#s3_table_action}
  */
  readonly s3TableAction?: string;
  /**
  * The scope for S3 Tables publishing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_granularity RedshiftserverlessExpressConfiguration#s3_table_granularity}
  */
  readonly s3TableGranularity?: string;
  /**
  * The KMS key used to encrypt the published S3 Tables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_kms_key_id RedshiftserverlessExpressConfiguration#s3_table_kms_key_id}
  */
  readonly s3TableKmsKeyId?: string;
  /**
  * The system tables (or "all") to publish to S3 Tables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_names RedshiftserverlessExpressConfiguration#s3_table_names}
  */
  readonly s3TableNames?: string[];
}

export function redshiftserverlessExpressConfigurationLoggingConfigurationToTerraform(struct?: RedshiftserverlessExpressConfigurationLoggingConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    log_destination_type: cdktn.stringToTerraform(struct!.logDestinationType),
    log_exports: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.logExports),
    s3_table_action: cdktn.stringToTerraform(struct!.s3TableAction),
    s3_table_granularity: cdktn.stringToTerraform(struct!.s3TableGranularity),
    s3_table_kms_key_id: cdktn.stringToTerraform(struct!.s3TableKmsKeyId),
    s3_table_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.s3TableNames),
  }
}


export function redshiftserverlessExpressConfigurationLoggingConfigurationToHclTerraform(struct?: RedshiftserverlessExpressConfigurationLoggingConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    log_destination_type: {
      value: cdktn.stringToHclTerraform(struct!.logDestinationType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    log_exports: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.logExports),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    s3_table_action: {
      value: cdktn.stringToHclTerraform(struct!.s3TableAction),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_table_granularity: {
      value: cdktn.stringToHclTerraform(struct!.s3TableGranularity),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_table_kms_key_id: {
      value: cdktn.stringToHclTerraform(struct!.s3TableKmsKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_table_names: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.s3TableNames),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RedshiftserverlessExpressConfigurationLoggingConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._logDestinationType !== undefined) {
      hasAnyValues = true;
      internalValueResult.logDestinationType = this._logDestinationType;
    }
    if (this._logExports !== undefined) {
      hasAnyValues = true;
      internalValueResult.logExports = this._logExports;
    }
    if (this._s3TableAction !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3TableAction = this._s3TableAction;
    }
    if (this._s3TableGranularity !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3TableGranularity = this._s3TableGranularity;
    }
    if (this._s3TableKmsKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3TableKmsKeyId = this._s3TableKmsKeyId;
    }
    if (this._s3TableNames !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3TableNames = this._s3TableNames;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RedshiftserverlessExpressConfigurationLoggingConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._logDestinationType = undefined;
      this._logExports = undefined;
      this._s3TableAction = undefined;
      this._s3TableGranularity = undefined;
      this._s3TableKmsKeyId = undefined;
      this._s3TableNames = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._logDestinationType = value.logDestinationType;
      this._logExports = value.logExports;
      this._s3TableAction = value.s3TableAction;
      this._s3TableGranularity = value.s3TableGranularity;
      this._s3TableKmsKeyId = value.s3TableKmsKeyId;
      this._s3TableNames = value.s3TableNames;
    }
  }

  // log_destination_type - computed: true, optional: true, required: false
  private _logDestinationType?: string; 
  public get logDestinationType() {
    return this.getStringAttribute('log_destination_type');
  }
  public set logDestinationType(value: string) {
    this._logDestinationType = value;
  }
  public resetLogDestinationType() {
    this._logDestinationType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logDestinationTypeInput() {
    return this._logDestinationType;
  }

  // log_exports - computed: true, optional: true, required: false
  private _logExports?: string[]; 
  public get logExports() {
    return this.getListAttribute('log_exports');
  }
  public set logExports(value: string[]) {
    this._logExports = value;
  }
  public resetLogExports() {
    this._logExports = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logExportsInput() {
    return this._logExports;
  }

  // s3_table_action - computed: true, optional: true, required: false
  private _s3TableAction?: string; 
  public get s3TableAction() {
    return this.getStringAttribute('s3_table_action');
  }
  public set s3TableAction(value: string) {
    this._s3TableAction = value;
  }
  public resetS3TableAction() {
    this._s3TableAction = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3TableActionInput() {
    return this._s3TableAction;
  }

  // s3_table_granularity - computed: true, optional: true, required: false
  private _s3TableGranularity?: string; 
  public get s3TableGranularity() {
    return this.getStringAttribute('s3_table_granularity');
  }
  public set s3TableGranularity(value: string) {
    this._s3TableGranularity = value;
  }
  public resetS3TableGranularity() {
    this._s3TableGranularity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3TableGranularityInput() {
    return this._s3TableGranularity;
  }

  // s3_table_kms_key_id - computed: true, optional: true, required: false
  private _s3TableKmsKeyId?: string; 
  public get s3TableKmsKeyId() {
    return this.getStringAttribute('s3_table_kms_key_id');
  }
  public set s3TableKmsKeyId(value: string) {
    this._s3TableKmsKeyId = value;
  }
  public resetS3TableKmsKeyId() {
    this._s3TableKmsKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3TableKmsKeyIdInput() {
    return this._s3TableKmsKeyId;
  }

  // s3_table_names - computed: true, optional: true, required: false
  private _s3TableNames?: string[]; 
  public get s3TableNames() {
    return this.getListAttribute('s3_table_names');
  }
  public set s3TableNames(value: string[]) {
    this._s3TableNames = value;
  }
  public resetS3TableNames() {
    this._s3TableNames = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3TableNamesInput() {
    return this._s3TableNames;
  }

  // s3_table_publish_status - computed: true, optional: false, required: false
  private _s3TablePublishStatus = new RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(this, "s3_table_publish_status");
  public get s3TablePublishStatus() {
    return this._s3TablePublishStatus;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration awscc_redshiftserverless_express_configuration}
*/
export class RedshiftserverlessExpressConfiguration extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_redshiftserverless_express_configuration";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the RedshiftserverlessExpressConfiguration to import
  * @param importFromId The id of the existing RedshiftserverlessExpressConfiguration that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the RedshiftserverlessExpressConfiguration to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_redshiftserverless_express_configuration", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration awscc_redshiftserverless_express_configuration} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options RedshiftserverlessExpressConfigurationConfig = {}
  */
  public constructor(scope: Construct, id: string, config: RedshiftserverlessExpressConfigurationConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'awscc_redshiftserverless_express_configuration',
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
    this._configParameters.internalValue = config.configParameters;
    this._loggingConfiguration.internalValue = config.loggingConfiguration;
    this._maxCapacity = config.maxCapacity;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // config_parameters - computed: true, optional: true, required: false
  private _configParameters = new RedshiftserverlessExpressConfigurationConfigParametersList(this, "config_parameters", true);
  public get configParameters() {
    return this._configParameters;
  }
  public putConfigParameters(value: RedshiftserverlessExpressConfigurationConfigParameters[] | cdktn.IResolvable) {
    this._configParameters.internalValue = value;
  }
  public resetConfigParameters() {
    this._configParameters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configParametersInput() {
    return this._configParameters.internalValue;
  }

  // db_name - computed: true, optional: false, required: false
  public get dbName() {
    return this.getStringAttribute('db_name');
  }

  // endpoint - computed: true, optional: false, required: false
  private _endpoint = new RedshiftserverlessExpressConfigurationEndpointOutputReference(this, "endpoint");
  public get endpoint() {
    return this._endpoint;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // logging_configuration - computed: true, optional: true, required: false
  private _loggingConfiguration = new RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(this, "logging_configuration");
  public get loggingConfiguration() {
    return this._loggingConfiguration;
  }
  public putLoggingConfiguration(value: RedshiftserverlessExpressConfigurationLoggingConfiguration) {
    this._loggingConfiguration.internalValue = value;
  }
  public resetLoggingConfiguration() {
    this._loggingConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get loggingConfigurationInput() {
    return this._loggingConfiguration.internalValue;
  }

  // max_capacity - computed: true, optional: true, required: false
  private _maxCapacity?: number; 
  public get maxCapacity() {
    return this.getNumberAttribute('max_capacity');
  }
  public set maxCapacity(value: number) {
    this._maxCapacity = value;
  }
  public resetMaxCapacity() {
    this._maxCapacity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxCapacityInput() {
    return this._maxCapacity;
  }

  // workgroup_arn - computed: true, optional: false, required: false
  public get workgroupArn() {
    return this.getStringAttribute('workgroup_arn');
  }

  // workgroup_name - computed: true, optional: false, required: false
  public get workgroupName() {
    return this.getStringAttribute('workgroup_name');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      config_parameters: cdktn.listMapper(redshiftserverlessExpressConfigurationConfigParametersToTerraform, false)(this._configParameters.internalValue),
      logging_configuration: redshiftserverlessExpressConfigurationLoggingConfigurationToTerraform(this._loggingConfiguration.internalValue),
      max_capacity: cdktn.numberToTerraform(this._maxCapacity),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      config_parameters: {
        value: cdktn.listMapperHcl(redshiftserverlessExpressConfigurationConfigParametersToHclTerraform, false)(this._configParameters.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "RedshiftserverlessExpressConfigurationConfigParametersList",
      },
      logging_configuration: {
        value: redshiftserverlessExpressConfigurationLoggingConfigurationToHclTerraform(this._loggingConfiguration.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RedshiftserverlessExpressConfigurationLoggingConfiguration",
      },
      max_capacity: {
        value: cdktn.numberToHclTerraform(this._maxCapacity),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
