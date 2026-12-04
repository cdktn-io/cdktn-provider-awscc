/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface Amplifygen3IntegrationConfigurationConfig extends cdktn.TerraformMetaArguments {
  /**
  * The environment variables the integration provides to connected apps.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables Amplifygen3IntegrationConfiguration#environment_variables}
  */
  readonly environmentVariables?: Amplifygen3IntegrationConfigurationEnvironmentVariables[] | cdktn.IResolvable;
  /**
  * The name of the integration configuration. The name must be unique within the account and Region.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name Amplifygen3IntegrationConfiguration#integration_name}
  */
  readonly integrationName: string;
  /**
  * The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id Amplifygen3IntegrationConfiguration#integration_type_id}
  */
  readonly integrationTypeId: string;
  /**
  * The resource the integration targets. The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration Amplifygen3IntegrationConfiguration#resource_configuration}
  */
  readonly resourceConfiguration?: Amplifygen3IntegrationConfigurationResourceConfiguration;
  /**
  * The tags to apply to the integration configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags Amplifygen3IntegrationConfiguration#tags}
  */
  readonly tags?: Amplifygen3IntegrationConfigurationTags[] | cdktn.IResolvable;
}
export interface Amplifygen3IntegrationConfigurationEnvironmentVariables {
  /**
  * The name of a variable the integration type provides.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key Amplifygen3IntegrationConfiguration#key}
  */
  readonly key?: string;
  /**
  * The name that connected apps see the variable as, in place of Key. Must differ from Key. Required for integration types other than custom.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override Amplifygen3IntegrationConfiguration#key_override}
  */
  readonly keyOverride?: string;
  /**
  * Whether a custom integration's variable value is plaintext or sensitive. Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type Amplifygen3IntegrationConfiguration#type}
  */
  readonly type?: string;
  /**
  * The value of a custom integration's variable. Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value Amplifygen3IntegrationConfiguration#value}
  */
  readonly value?: string;
}

export function amplifygen3IntegrationConfigurationEnvironmentVariablesToTerraform(struct?: Amplifygen3IntegrationConfigurationEnvironmentVariables | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    key_override: cdktn.stringToTerraform(struct!.keyOverride),
    type: cdktn.stringToTerraform(struct!.type),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function amplifygen3IntegrationConfigurationEnvironmentVariablesToHclTerraform(struct?: Amplifygen3IntegrationConfigurationEnvironmentVariables | cdktn.IResolvable): any {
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
    key_override: {
      value: cdktn.stringToHclTerraform(struct!.keyOverride),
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

export class Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Amplifygen3IntegrationConfigurationEnvironmentVariables | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._keyOverride !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyOverride = this._keyOverride;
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

  public set internalValue(value: Amplifygen3IntegrationConfigurationEnvironmentVariables | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._key = undefined;
      this._keyOverride = undefined;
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
      this._key = value.key;
      this._keyOverride = value.keyOverride;
      this._type = value.type;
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

  // key_override - computed: true, optional: true, required: false
  private _keyOverride?: string; 
  public get keyOverride() {
    return this.getStringAttribute('key_override');
  }
  public set keyOverride(value: string) {
    this._keyOverride = value;
  }
  public resetKeyOverride() {
    this._keyOverride = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyOverrideInput() {
    return this._keyOverride;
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

export class Amplifygen3IntegrationConfigurationEnvironmentVariablesList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3IntegrationConfigurationEnvironmentVariables[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference {
    return new Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Amplifygen3IntegrationConfigurationResourceConfigurationBedrock {
  /**
  * The ID of the foundation model or system-defined inference profile.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id Amplifygen3IntegrationConfiguration#model_id}
  */
  readonly modelId?: string;
  /**
  * The Region that apps invoke Amazon Bedrock in.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name Amplifygen3IntegrationConfiguration#region_name}
  */
  readonly regionName?: string;
}

export function amplifygen3IntegrationConfigurationResourceConfigurationBedrockToTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    model_id: cdktn.stringToTerraform(struct!.modelId),
    region_name: cdktn.stringToTerraform(struct!.regionName),
  }
}


export function amplifygen3IntegrationConfigurationResourceConfigurationBedrockToHclTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    model_id: {
      value: cdktn.stringToHclTerraform(struct!.modelId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region_name: {
      value: cdktn.stringToHclTerraform(struct!.regionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3IntegrationConfigurationResourceConfigurationBedrock | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._modelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelId = this._modelId;
    }
    if (this._regionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.regionName = this._regionName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._modelId = undefined;
      this._regionName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._modelId = value.modelId;
      this._regionName = value.regionName;
    }
  }

  // model_id - computed: true, optional: true, required: false
  private _modelId?: string; 
  public get modelId() {
    return this.getStringAttribute('model_id');
  }
  public set modelId(value: string) {
    this._modelId = value;
  }
  public resetModelId() {
    this._modelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelIdInput() {
    return this._modelId;
  }

  // region_name - computed: true, optional: true, required: false
  private _regionName?: string; 
  public get regionName() {
    return this.getStringAttribute('region_name');
  }
  public set regionName(value: string) {
    this._regionName = value;
  }
  public resetRegionName() {
    this._regionName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionNameInput() {
    return this._regionName;
  }
}
export interface Amplifygen3IntegrationConfigurationResourceConfigurationCustom {
  /**
  * The ARN of the custom resource, when the target is ARN-addressable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn Amplifygen3IntegrationConfiguration#resource_arn}
  */
  readonly resourceArn?: string;
}

export function amplifygen3IntegrationConfigurationResourceConfigurationCustomToTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    resource_arn: cdktn.stringToTerraform(struct!.resourceArn),
  }
}


export function amplifygen3IntegrationConfigurationResourceConfigurationCustomToHclTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    resource_arn: {
      value: cdktn.stringToHclTerraform(struct!.resourceArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3IntegrationConfigurationResourceConfigurationCustom | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._resourceArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.resourceArn = this._resourceArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3IntegrationConfigurationResourceConfigurationCustom | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._resourceArn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._resourceArn = value.resourceArn;
    }
  }

  // resource_arn - computed: true, optional: true, required: false
  private _resourceArn?: string; 
  public get resourceArn() {
    return this.getStringAttribute('resource_arn');
  }
  public set resourceArn(value: string) {
    this._resourceArn = value;
  }
  public resetResourceArn() {
    this._resourceArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceArnInput() {
    return this._resourceArn;
  }
}
export interface Amplifygen3IntegrationConfigurationResourceConfigurationDsql {
  /**
  * The ARN of the Aurora DSQL cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn Amplifygen3IntegrationConfiguration#cluster_arn}
  */
  readonly clusterArn?: string;
  /**
  * The database user that apps connect as.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user Amplifygen3IntegrationConfiguration#database_user}
  */
  readonly databaseUser?: string;
}

export function amplifygen3IntegrationConfigurationResourceConfigurationDsqlToTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationDsql | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cluster_arn: cdktn.stringToTerraform(struct!.clusterArn),
    database_user: cdktn.stringToTerraform(struct!.databaseUser),
  }
}


export function amplifygen3IntegrationConfigurationResourceConfigurationDsqlToHclTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationDsql | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cluster_arn: {
      value: cdktn.stringToHclTerraform(struct!.clusterArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    database_user: {
      value: cdktn.stringToHclTerraform(struct!.databaseUser),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3IntegrationConfigurationResourceConfigurationDsql | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clusterArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.clusterArn = this._clusterArn;
    }
    if (this._databaseUser !== undefined) {
      hasAnyValues = true;
      internalValueResult.databaseUser = this._databaseUser;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3IntegrationConfigurationResourceConfigurationDsql | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clusterArn = undefined;
      this._databaseUser = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clusterArn = value.clusterArn;
      this._databaseUser = value.databaseUser;
    }
  }

  // cluster_arn - computed: true, optional: true, required: false
  private _clusterArn?: string; 
  public get clusterArn() {
    return this.getStringAttribute('cluster_arn');
  }
  public set clusterArn(value: string) {
    this._clusterArn = value;
  }
  public resetClusterArn() {
    this._clusterArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clusterArnInput() {
    return this._clusterArn;
  }

  // database_user - computed: true, optional: true, required: false
  private _databaseUser?: string; 
  public get databaseUser() {
    return this.getStringAttribute('database_user');
  }
  public set databaseUser(value: string) {
    this._databaseUser = value;
  }
  public resetDatabaseUser() {
    this._databaseUser = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseUserInput() {
    return this._databaseUser;
  }
}
export interface Amplifygen3IntegrationConfigurationResourceConfigurationS3 {
  /**
  * The ARN of the Amazon S3 bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn Amplifygen3IntegrationConfiguration#bucket_arn}
  */
  readonly bucketArn?: string;
}

export function amplifygen3IntegrationConfigurationResourceConfigurationS3ToTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationS3 | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
  }
}


export function amplifygen3IntegrationConfigurationResourceConfigurationS3ToHclTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfigurationS3 | cdktn.IResolvable): any {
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
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3IntegrationConfigurationResourceConfigurationS3 | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketArn = this._bucketArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3IntegrationConfigurationResourceConfigurationS3 | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketArn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketArn = value.bucketArn;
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
}
export interface Amplifygen3IntegrationConfigurationResourceConfiguration {
  /**
  * An Amazon Bedrock model. Use with integration type aws:bedrock:model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock Amplifygen3IntegrationConfiguration#bedrock}
  */
  readonly bedrock?: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock;
  /**
  * A custom resource. Use with integration type custom.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom Amplifygen3IntegrationConfiguration#custom}
  */
  readonly custom?: Amplifygen3IntegrationConfigurationResourceConfigurationCustom;
  /**
  * An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql Amplifygen3IntegrationConfiguration#dsql}
  */
  readonly dsql?: Amplifygen3IntegrationConfigurationResourceConfigurationDsql;
  /**
  * An Amazon S3 bucket. Use with integration type aws:s3:bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 Amplifygen3IntegrationConfiguration#s3}
  */
  readonly s3?: Amplifygen3IntegrationConfigurationResourceConfigurationS3;
}

export function amplifygen3IntegrationConfigurationResourceConfigurationToTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bedrock: amplifygen3IntegrationConfigurationResourceConfigurationBedrockToTerraform(struct!.bedrock),
    custom: amplifygen3IntegrationConfigurationResourceConfigurationCustomToTerraform(struct!.custom),
    dsql: amplifygen3IntegrationConfigurationResourceConfigurationDsqlToTerraform(struct!.dsql),
    s3: amplifygen3IntegrationConfigurationResourceConfigurationS3ToTerraform(struct!.s3),
  }
}


export function amplifygen3IntegrationConfigurationResourceConfigurationToHclTerraform(struct?: Amplifygen3IntegrationConfigurationResourceConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bedrock: {
      value: amplifygen3IntegrationConfigurationResourceConfigurationBedrockToHclTerraform(struct!.bedrock),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3IntegrationConfigurationResourceConfigurationBedrock",
    },
    custom: {
      value: amplifygen3IntegrationConfigurationResourceConfigurationCustomToHclTerraform(struct!.custom),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3IntegrationConfigurationResourceConfigurationCustom",
    },
    dsql: {
      value: amplifygen3IntegrationConfigurationResourceConfigurationDsqlToHclTerraform(struct!.dsql),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3IntegrationConfigurationResourceConfigurationDsql",
    },
    s3: {
      value: amplifygen3IntegrationConfigurationResourceConfigurationS3ToHclTerraform(struct!.s3),
      isBlock: true,
      type: "struct",
      storageClassType: "Amplifygen3IntegrationConfigurationResourceConfigurationS3",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): Amplifygen3IntegrationConfigurationResourceConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bedrock?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.bedrock = this._bedrock?.internalValue;
    }
    if (this._custom?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.custom = this._custom?.internalValue;
    }
    if (this._dsql?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dsql = this._dsql?.internalValue;
    }
    if (this._s3?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3 = this._s3?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Amplifygen3IntegrationConfigurationResourceConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bedrock.internalValue = undefined;
      this._custom.internalValue = undefined;
      this._dsql.internalValue = undefined;
      this._s3.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bedrock.internalValue = value.bedrock;
      this._custom.internalValue = value.custom;
      this._dsql.internalValue = value.dsql;
      this._s3.internalValue = value.s3;
    }
  }

  // bedrock - computed: true, optional: true, required: false
  private _bedrock = new Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(this, "bedrock");
  public get bedrock() {
    return this._bedrock;
  }
  public putBedrock(value: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock) {
    this._bedrock.internalValue = value;
  }
  public resetBedrock() {
    this._bedrock.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bedrockInput() {
    return this._bedrock.internalValue;
  }

  // custom - computed: true, optional: true, required: false
  private _custom = new Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(this, "custom");
  public get custom() {
    return this._custom;
  }
  public putCustom(value: Amplifygen3IntegrationConfigurationResourceConfigurationCustom) {
    this._custom.internalValue = value;
  }
  public resetCustom() {
    this._custom.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customInput() {
    return this._custom.internalValue;
  }

  // dsql - computed: true, optional: true, required: false
  private _dsql = new Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(this, "dsql");
  public get dsql() {
    return this._dsql;
  }
  public putDsql(value: Amplifygen3IntegrationConfigurationResourceConfigurationDsql) {
    this._dsql.internalValue = value;
  }
  public resetDsql() {
    this._dsql.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dsqlInput() {
    return this._dsql.internalValue;
  }

  // s3 - computed: true, optional: true, required: false
  private _s3 = new Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(this, "s3");
  public get s3() {
    return this._s3;
  }
  public putS3(value: Amplifygen3IntegrationConfigurationResourceConfigurationS3) {
    this._s3.internalValue = value;
  }
  public resetS3() {
    this._s3.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3Input() {
    return this._s3.internalValue;
  }
}
export interface Amplifygen3IntegrationConfigurationTags {
  /**
  * The key name of the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key Amplifygen3IntegrationConfiguration#key}
  */
  readonly key?: string;
  /**
  * The value for the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value Amplifygen3IntegrationConfiguration#value}
  */
  readonly value?: string;
}

export function amplifygen3IntegrationConfigurationTagsToTerraform(struct?: Amplifygen3IntegrationConfigurationTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function amplifygen3IntegrationConfigurationTagsToHclTerraform(struct?: Amplifygen3IntegrationConfigurationTags | cdktn.IResolvable): any {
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

export class Amplifygen3IntegrationConfigurationTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Amplifygen3IntegrationConfigurationTags | cdktn.IResolvable | undefined {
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

  public set internalValue(value: Amplifygen3IntegrationConfigurationTags | cdktn.IResolvable | undefined) {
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

export class Amplifygen3IntegrationConfigurationTagsList extends cdktn.ComplexList {
  public internalValue? : Amplifygen3IntegrationConfigurationTags[] | cdktn.IResolvable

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
  public get(index: number): Amplifygen3IntegrationConfigurationTagsOutputReference {
    return new Amplifygen3IntegrationConfigurationTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration awscc_amplifygen3_integration_configuration}
*/
export class Amplifygen3IntegrationConfiguration extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_amplifygen3_integration_configuration";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import
  * @param importFromId The id of the existing Amplifygen3IntegrationConfiguration that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_integration_configuration", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration awscc_amplifygen3_integration_configuration} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options Amplifygen3IntegrationConfigurationConfig
  */
  public constructor(scope: Construct, id: string, config: Amplifygen3IntegrationConfigurationConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_amplifygen3_integration_configuration',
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
    this._environmentVariables.internalValue = config.environmentVariables;
    this._integrationName = config.integrationName;
    this._integrationTypeId = config.integrationTypeId;
    this._resourceConfiguration.internalValue = config.resourceConfiguration;
    this._tags.internalValue = config.tags;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // environment_variables - computed: true, optional: true, required: false
  private _environmentVariables = new Amplifygen3IntegrationConfigurationEnvironmentVariablesList(this, "environment_variables", true);
  public get environmentVariables() {
    return this._environmentVariables;
  }
  public putEnvironmentVariables(value: Amplifygen3IntegrationConfigurationEnvironmentVariables[] | cdktn.IResolvable) {
    this._environmentVariables.internalValue = value;
  }
  public resetEnvironmentVariables() {
    this._environmentVariables.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentVariablesInput() {
    return this._environmentVariables.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // integration_arn - computed: true, optional: false, required: false
  public get integrationArn() {
    return this.getStringAttribute('integration_arn');
  }

  // integration_name - computed: false, optional: false, required: true
  private _integrationName?: string; 
  public get integrationName() {
    return this.getStringAttribute('integration_name');
  }
  public set integrationName(value: string) {
    this._integrationName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationNameInput() {
    return this._integrationName;
  }

  // integration_type_id - computed: false, optional: false, required: true
  private _integrationTypeId?: string; 
  public get integrationTypeId() {
    return this.getStringAttribute('integration_type_id');
  }
  public set integrationTypeId(value: string) {
    this._integrationTypeId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationTypeIdInput() {
    return this._integrationTypeId;
  }

  // resource_configuration - computed: true, optional: true, required: false
  private _resourceConfiguration = new Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference(this, "resource_configuration");
  public get resourceConfiguration() {
    return this._resourceConfiguration;
  }
  public putResourceConfiguration(value: Amplifygen3IntegrationConfigurationResourceConfiguration) {
    this._resourceConfiguration.internalValue = value;
  }
  public resetResourceConfiguration() {
    this._resourceConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceConfigurationInput() {
    return this._resourceConfiguration.internalValue;
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new Amplifygen3IntegrationConfigurationTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }
  public putTags(value: Amplifygen3IntegrationConfigurationTags[] | cdktn.IResolvable) {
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
      environment_variables: cdktn.listMapper(amplifygen3IntegrationConfigurationEnvironmentVariablesToTerraform, false)(this._environmentVariables.internalValue),
      integration_name: cdktn.stringToTerraform(this._integrationName),
      integration_type_id: cdktn.stringToTerraform(this._integrationTypeId),
      resource_configuration: amplifygen3IntegrationConfigurationResourceConfigurationToTerraform(this._resourceConfiguration.internalValue),
      tags: cdktn.listMapper(amplifygen3IntegrationConfigurationTagsToTerraform, false)(this._tags.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      environment_variables: {
        value: cdktn.listMapperHcl(amplifygen3IntegrationConfigurationEnvironmentVariablesToHclTerraform, false)(this._environmentVariables.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "Amplifygen3IntegrationConfigurationEnvironmentVariablesList",
      },
      integration_name: {
        value: cdktn.stringToHclTerraform(this._integrationName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      integration_type_id: {
        value: cdktn.stringToHclTerraform(this._integrationTypeId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      resource_configuration: {
        value: amplifygen3IntegrationConfigurationResourceConfigurationToHclTerraform(this._resourceConfiguration.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "Amplifygen3IntegrationConfigurationResourceConfiguration",
      },
      tags: {
        value: cdktn.listMapperHcl(amplifygen3IntegrationConfigurationTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "Amplifygen3IntegrationConfigurationTagsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
