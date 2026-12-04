/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccRedshiftserverlessExpressConfigurationConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#id DataAwsccRedshiftserverlessExpressConfiguration#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccRedshiftserverlessExpressConfigurationConfigParameters {
}

export function dataAwsccRedshiftserverlessExpressConfigurationConfigParametersToTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationConfigParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccRedshiftserverlessExpressConfigurationConfigParametersToHclTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationConfigParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccRedshiftserverlessExpressConfigurationConfigParameters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccRedshiftserverlessExpressConfigurationConfigParameters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // parameter_key - computed: true, optional: false, required: false
  public get parameterKey() {
    return this.getStringAttribute('parameter_key');
  }

  // parameter_value - computed: true, optional: false, required: false
  public get parameterValue() {
    return this.getStringAttribute('parameter_value');
  }
}

export class DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference {
    return new DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccRedshiftserverlessExpressConfigurationEndpoint {
}

export function dataAwsccRedshiftserverlessExpressConfigurationEndpointToTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationEndpoint): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccRedshiftserverlessExpressConfigurationEndpointToHclTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationEndpoint): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccRedshiftserverlessExpressConfigurationEndpoint | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccRedshiftserverlessExpressConfigurationEndpoint | undefined) {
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
export interface DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus {
}

export function dataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusToTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusToHclTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus | undefined) {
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
export interface DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration {
}

export function dataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationToTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationToHclTerraform(struct?: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // log_destination_type - computed: true, optional: false, required: false
  public get logDestinationType() {
    return this.getStringAttribute('log_destination_type');
  }

  // log_exports - computed: true, optional: false, required: false
  public get logExports() {
    return this.getListAttribute('log_exports');
  }

  // s3_table_action - computed: true, optional: false, required: false
  public get s3TableAction() {
    return this.getStringAttribute('s3_table_action');
  }

  // s3_table_granularity - computed: true, optional: false, required: false
  public get s3TableGranularity() {
    return this.getStringAttribute('s3_table_granularity');
  }

  // s3_table_kms_key_id - computed: true, optional: false, required: false
  public get s3TableKmsKeyId() {
    return this.getStringAttribute('s3_table_kms_key_id');
  }

  // s3_table_names - computed: true, optional: false, required: false
  public get s3TableNames() {
    return this.getListAttribute('s3_table_names');
  }

  // s3_table_publish_status - computed: true, optional: false, required: false
  private _s3TablePublishStatus = new DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(this, "s3_table_publish_status");
  public get s3TablePublishStatus() {
    return this._s3TablePublishStatus;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration awscc_redshiftserverless_express_configuration}
*/
export class DataAwsccRedshiftserverlessExpressConfiguration extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_redshiftserverless_express_configuration";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccRedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccRedshiftserverlessExpressConfiguration to import
  * @param importFromId The id of the existing DataAwsccRedshiftserverlessExpressConfiguration that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccRedshiftserverlessExpressConfiguration to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_redshiftserverless_express_configuration", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration awscc_redshiftserverless_express_configuration} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccRedshiftserverlessExpressConfigurationConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccRedshiftserverlessExpressConfigurationConfig) {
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
    this._id = config.id;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // config_parameters - computed: true, optional: false, required: false
  private _configParameters = new DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList(this, "config_parameters", true);
  public get configParameters() {
    return this._configParameters;
  }

  // db_name - computed: true, optional: false, required: false
  public get dbName() {
    return this.getStringAttribute('db_name');
  }

  // endpoint - computed: true, optional: false, required: false
  private _endpoint = new DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference(this, "endpoint");
  public get endpoint() {
    return this._endpoint;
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

  // logging_configuration - computed: true, optional: false, required: false
  private _loggingConfiguration = new DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(this, "logging_configuration");
  public get loggingConfiguration() {
    return this._loggingConfiguration;
  }

  // max_capacity - computed: true, optional: false, required: false
  public get maxCapacity() {
    return this.getNumberAttribute('max_capacity');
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
