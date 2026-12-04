/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface CloudwatchExperimentConfig extends cdktn.TerraformMetaArguments {
  /**
  * A description of the experiment. Up to 1,024 characters, with no control characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description CloudwatchExperiment#description}
  */
  readonly description?: string;
  /**
  * The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config CloudwatchExperiment#experiment_config}
  */
  readonly experimentConfig: CloudwatchExperimentExperimentConfig;
  /**
  * The type of the experiment, which determines what its runs test the target against. Cannot be changed after the experiment is created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type CloudwatchExperiment#experiment_type}
  */
  readonly experimentType: string;
  /**
  * The name of the experiment, 1 to 256 characters with no control characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name CloudwatchExperiment#name}
  */
  readonly name?: string;
  /**
  * An array of key-value pairs to apply to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags CloudwatchExperiment#tags}
  */
  readonly tags?: CloudwatchExperimentTags[] | cdktn.IResolvable;
  /**
  * The target that the experiment tests, including its service name, environment, and definition. Cannot be changed after the experiment is created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target CloudwatchExperiment#target}
  */
  readonly target: CloudwatchExperimentTarget;
}
export interface CloudwatchExperimentExperimentConfigDataset {
  /**
  * Whether to collect statistics from the target's spans after each run ends. When true, the execution role needs telemetry query permissions, and the queries are billed to the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats CloudwatchExperiment#collect_trace_stats}
  */
  readonly collectTraceStats?: boolean | cdktn.IResolvable;
  /**
  * The ARN of the IAM role that the service assumes to perform hosted runs and write run records. The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn CloudwatchExperiment#execution_role_arn}
  */
  readonly executionRoleArn: string;
  /**
  * The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. Each run writes to its own log stream in it.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group CloudwatchExperiment#results_log_group}
  */
  readonly resultsLogGroup: string;
  /**
  * The log groups that contain the target's spans, if they are not in aws/spans.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups CloudwatchExperiment#trace_log_groups}
  */
  readonly traceLogGroups?: string[];
}

export function cloudwatchExperimentExperimentConfigDatasetToTerraform(struct?: CloudwatchExperimentExperimentConfigDataset | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    collect_trace_stats: cdktn.booleanToTerraform(struct!.collectTraceStats),
    execution_role_arn: cdktn.stringToTerraform(struct!.executionRoleArn),
    results_log_group: cdktn.stringToTerraform(struct!.resultsLogGroup),
    trace_log_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.traceLogGroups),
  }
}


export function cloudwatchExperimentExperimentConfigDatasetToHclTerraform(struct?: CloudwatchExperimentExperimentConfigDataset | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    collect_trace_stats: {
      value: cdktn.booleanToHclTerraform(struct!.collectTraceStats),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    execution_role_arn: {
      value: cdktn.stringToHclTerraform(struct!.executionRoleArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    results_log_group: {
      value: cdktn.stringToHclTerraform(struct!.resultsLogGroup),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    trace_log_groups: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.traceLogGroups),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentExperimentConfigDatasetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentExperimentConfigDataset | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._collectTraceStats !== undefined) {
      hasAnyValues = true;
      internalValueResult.collectTraceStats = this._collectTraceStats;
    }
    if (this._executionRoleArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.executionRoleArn = this._executionRoleArn;
    }
    if (this._resultsLogGroup !== undefined) {
      hasAnyValues = true;
      internalValueResult.resultsLogGroup = this._resultsLogGroup;
    }
    if (this._traceLogGroups !== undefined) {
      hasAnyValues = true;
      internalValueResult.traceLogGroups = this._traceLogGroups;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentExperimentConfigDataset | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._collectTraceStats = undefined;
      this._executionRoleArn = undefined;
      this._resultsLogGroup = undefined;
      this._traceLogGroups = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._collectTraceStats = value.collectTraceStats;
      this._executionRoleArn = value.executionRoleArn;
      this._resultsLogGroup = value.resultsLogGroup;
      this._traceLogGroups = value.traceLogGroups;
    }
  }

  // collect_trace_stats - computed: true, optional: true, required: false
  private _collectTraceStats?: boolean | cdktn.IResolvable; 
  public get collectTraceStats() {
    return this.getBooleanAttribute('collect_trace_stats');
  }
  public set collectTraceStats(value: boolean | cdktn.IResolvable) {
    this._collectTraceStats = value;
  }
  public resetCollectTraceStats() {
    this._collectTraceStats = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get collectTraceStatsInput() {
    return this._collectTraceStats;
  }

  // execution_role_arn - computed: false, optional: false, required: true
  private _executionRoleArn?: string; 
  public get executionRoleArn() {
    return this.getStringAttribute('execution_role_arn');
  }
  public set executionRoleArn(value: string) {
    this._executionRoleArn = value;
  }
  // Temporarily expose input value. Use with caution.
  public get executionRoleArnInput() {
    return this._executionRoleArn;
  }

  // results_log_group - computed: false, optional: false, required: true
  private _resultsLogGroup?: string; 
  public get resultsLogGroup() {
    return this.getStringAttribute('results_log_group');
  }
  public set resultsLogGroup(value: string) {
    this._resultsLogGroup = value;
  }
  // Temporarily expose input value. Use with caution.
  public get resultsLogGroupInput() {
    return this._resultsLogGroup;
  }

  // trace_log_groups - computed: true, optional: true, required: false
  private _traceLogGroups?: string[]; 
  public get traceLogGroups() {
    return this.getListAttribute('trace_log_groups');
  }
  public set traceLogGroups(value: string[]) {
    this._traceLogGroups = value;
  }
  public resetTraceLogGroups() {
    this._traceLogGroups = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get traceLogGroupsInput() {
    return this._traceLogGroups;
  }
}
export interface CloudwatchExperimentExperimentConfig {
  /**
  * Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset CloudwatchExperiment#dataset}
  */
  readonly dataset: CloudwatchExperimentExperimentConfigDataset;
}

export function cloudwatchExperimentExperimentConfigToTerraform(struct?: CloudwatchExperimentExperimentConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dataset: cloudwatchExperimentExperimentConfigDatasetToTerraform(struct!.dataset),
  }
}


export function cloudwatchExperimentExperimentConfigToHclTerraform(struct?: CloudwatchExperimentExperimentConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dataset: {
      value: cloudwatchExperimentExperimentConfigDatasetToHclTerraform(struct!.dataset),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudwatchExperimentExperimentConfigDataset",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentExperimentConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentExperimentConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataset?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataset = this._dataset?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentExperimentConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._dataset.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._dataset.internalValue = value.dataset;
    }
  }

  // dataset - computed: false, optional: false, required: true
  private _dataset = new CloudwatchExperimentExperimentConfigDatasetOutputReference(this, "dataset");
  public get dataset() {
    return this._dataset;
  }
  public putDataset(value: CloudwatchExperimentExperimentConfigDataset) {
    this._dataset.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetInput() {
    return this._dataset.internalValue;
  }
}
export interface CloudwatchExperimentTags {
  /**
  * The key name of the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#key CloudwatchExperiment#key}
  */
  readonly key?: string;
  /**
  * The value for the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#value CloudwatchExperiment#value}
  */
  readonly value?: string;
}

export function cloudwatchExperimentTagsToTerraform(struct?: CloudwatchExperimentTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function cloudwatchExperimentTagsToHclTerraform(struct?: CloudwatchExperimentTags | cdktn.IResolvable): any {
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

export class CloudwatchExperimentTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): CloudwatchExperimentTags | cdktn.IResolvable | undefined {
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

  public set internalValue(value: CloudwatchExperimentTags | cdktn.IResolvable | undefined) {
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

export class CloudwatchExperimentTagsList extends cdktn.ComplexList {
  public internalValue? : CloudwatchExperimentTags[] | cdktn.IResolvable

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
  public get(index: number): CloudwatchExperimentTagsOutputReference {
    return new CloudwatchExperimentTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface CloudwatchExperimentTargetDefinitionAgentCoreRuntime {
  /**
  * The ARN of the AgentCore Runtime.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn CloudwatchExperiment#runtime_arn}
  */
  readonly runtimeArn?: string;
}

export function cloudwatchExperimentTargetDefinitionAgentCoreRuntimeToTerraform(struct?: CloudwatchExperimentTargetDefinitionAgentCoreRuntime | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    runtime_arn: cdktn.stringToTerraform(struct!.runtimeArn),
  }
}


export function cloudwatchExperimentTargetDefinitionAgentCoreRuntimeToHclTerraform(struct?: CloudwatchExperimentTargetDefinitionAgentCoreRuntime | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    runtime_arn: {
      value: cdktn.stringToHclTerraform(struct!.runtimeArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentTargetDefinitionAgentCoreRuntime | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._runtimeArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.runtimeArn = this._runtimeArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentTargetDefinitionAgentCoreRuntime | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._runtimeArn = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._runtimeArn = value.runtimeArn;
    }
  }

  // runtime_arn - computed: true, optional: true, required: false
  private _runtimeArn?: string; 
  public get runtimeArn() {
    return this.getStringAttribute('runtime_arn');
  }
  public set runtimeArn(value: string) {
    this._runtimeArn = value;
  }
  public resetRuntimeArn() {
    this._runtimeArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runtimeArnInput() {
    return this._runtimeArn;
  }
}
export interface CloudwatchExperimentTargetDefinitionHttpsEndpoint {
  /**
  * The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url CloudwatchExperiment#base_url}
  */
  readonly baseUrl?: string;
}

export function cloudwatchExperimentTargetDefinitionHttpsEndpointToTerraform(struct?: CloudwatchExperimentTargetDefinitionHttpsEndpoint | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    base_url: cdktn.stringToTerraform(struct!.baseUrl),
  }
}


export function cloudwatchExperimentTargetDefinitionHttpsEndpointToHclTerraform(struct?: CloudwatchExperimentTargetDefinitionHttpsEndpoint | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    base_url: {
      value: cdktn.stringToHclTerraform(struct!.baseUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentTargetDefinitionHttpsEndpoint | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._baseUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.baseUrl = this._baseUrl;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentTargetDefinitionHttpsEndpoint | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._baseUrl = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._baseUrl = value.baseUrl;
    }
  }

  // base_url - computed: true, optional: true, required: false
  private _baseUrl?: string; 
  public get baseUrl() {
    return this.getStringAttribute('base_url');
  }
  public set baseUrl(value: string) {
    this._baseUrl = value;
  }
  public resetBaseUrl() {
    this._baseUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get baseUrlInput() {
    return this._baseUrl;
  }
}
export interface CloudwatchExperimentTargetDefinition {
  /**
  * An AgentCore Runtime target. Each run specifies one of its endpoints.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime CloudwatchExperiment#agent_core_runtime}
  */
  readonly agentCoreRuntime?: CloudwatchExperimentTargetDefinitionAgentCoreRuntime;
  /**
  * Any other target, such as a prompt, a model, or a script. Used by runs reported from your own code.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom CloudwatchExperiment#custom}
  */
  readonly custom?: string;
  /**
  * A service target reached over HTTPS.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint CloudwatchExperiment#https_endpoint}
  */
  readonly httpsEndpoint?: CloudwatchExperimentTargetDefinitionHttpsEndpoint;
}

export function cloudwatchExperimentTargetDefinitionToTerraform(struct?: CloudwatchExperimentTargetDefinition | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    agent_core_runtime: cloudwatchExperimentTargetDefinitionAgentCoreRuntimeToTerraform(struct!.agentCoreRuntime),
    custom: cdktn.stringToTerraform(struct!.custom),
    https_endpoint: cloudwatchExperimentTargetDefinitionHttpsEndpointToTerraform(struct!.httpsEndpoint),
  }
}


export function cloudwatchExperimentTargetDefinitionToHclTerraform(struct?: CloudwatchExperimentTargetDefinition | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    agent_core_runtime: {
      value: cloudwatchExperimentTargetDefinitionAgentCoreRuntimeToHclTerraform(struct!.agentCoreRuntime),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudwatchExperimentTargetDefinitionAgentCoreRuntime",
    },
    custom: {
      value: cdktn.stringToHclTerraform(struct!.custom),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    https_endpoint: {
      value: cloudwatchExperimentTargetDefinitionHttpsEndpointToHclTerraform(struct!.httpsEndpoint),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudwatchExperimentTargetDefinitionHttpsEndpoint",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentTargetDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentTargetDefinition | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._agentCoreRuntime?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.agentCoreRuntime = this._agentCoreRuntime?.internalValue;
    }
    if (this._custom !== undefined) {
      hasAnyValues = true;
      internalValueResult.custom = this._custom;
    }
    if (this._httpsEndpoint?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpsEndpoint = this._httpsEndpoint?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentTargetDefinition | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._agentCoreRuntime.internalValue = undefined;
      this._custom = undefined;
      this._httpsEndpoint.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._agentCoreRuntime.internalValue = value.agentCoreRuntime;
      this._custom = value.custom;
      this._httpsEndpoint.internalValue = value.httpsEndpoint;
    }
  }

  // agent_core_runtime - computed: true, optional: true, required: false
  private _agentCoreRuntime = new CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference(this, "agent_core_runtime");
  public get agentCoreRuntime() {
    return this._agentCoreRuntime;
  }
  public putAgentCoreRuntime(value: CloudwatchExperimentTargetDefinitionAgentCoreRuntime) {
    this._agentCoreRuntime.internalValue = value;
  }
  public resetAgentCoreRuntime() {
    this._agentCoreRuntime.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get agentCoreRuntimeInput() {
    return this._agentCoreRuntime.internalValue;
  }

  // custom - computed: true, optional: true, required: false
  private _custom?: string; 
  public get custom() {
    return this.getStringAttribute('custom');
  }
  public set custom(value: string) {
    this._custom = value;
  }
  public resetCustom() {
    this._custom = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customInput() {
    return this._custom;
  }

  // https_endpoint - computed: true, optional: true, required: false
  private _httpsEndpoint = new CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference(this, "https_endpoint");
  public get httpsEndpoint() {
    return this._httpsEndpoint;
  }
  public putHttpsEndpoint(value: CloudwatchExperimentTargetDefinitionHttpsEndpoint) {
    this._httpsEndpoint.internalValue = value;
  }
  public resetHttpsEndpoint() {
    this._httpsEndpoint.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpsEndpointInput() {
    return this._httpsEndpoint.internalValue;
  }
}
export interface CloudwatchExperimentTarget {
  /**
  * The kind of target and its identity. Cannot be changed after the experiment is created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition CloudwatchExperiment#definition}
  */
  readonly definition: CloudwatchExperimentTargetDefinition;
  /**
  * The environment the target runs in, for example beta or prod. Copied, with ServiceName, into every case and run record.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment CloudwatchExperiment#environment}
  */
  readonly environment: string;
  /**
  * A display name for the target.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name CloudwatchExperiment#name}
  */
  readonly name?: string;
  /**
  * The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name CloudwatchExperiment#service_name}
  */
  readonly serviceName: string;
}

export function cloudwatchExperimentTargetToTerraform(struct?: CloudwatchExperimentTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    definition: cloudwatchExperimentTargetDefinitionToTerraform(struct!.definition),
    environment: cdktn.stringToTerraform(struct!.environment),
    name: cdktn.stringToTerraform(struct!.name),
    service_name: cdktn.stringToTerraform(struct!.serviceName),
  }
}


export function cloudwatchExperimentTargetToHclTerraform(struct?: CloudwatchExperimentTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    definition: {
      value: cloudwatchExperimentTargetDefinitionToHclTerraform(struct!.definition),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudwatchExperimentTargetDefinition",
    },
    environment: {
      value: cdktn.stringToHclTerraform(struct!.environment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service_name: {
      value: cdktn.stringToHclTerraform(struct!.serviceName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudwatchExperimentTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudwatchExperimentTarget | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._definition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.definition = this._definition?.internalValue;
    }
    if (this._environment !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._serviceName !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceName = this._serviceName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudwatchExperimentTarget | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._definition.internalValue = undefined;
      this._environment = undefined;
      this._name = undefined;
      this._serviceName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._definition.internalValue = value.definition;
      this._environment = value.environment;
      this._name = value.name;
      this._serviceName = value.serviceName;
    }
  }

  // definition - computed: false, optional: false, required: true
  private _definition = new CloudwatchExperimentTargetDefinitionOutputReference(this, "definition");
  public get definition() {
    return this._definition;
  }
  public putDefinition(value: CloudwatchExperimentTargetDefinition) {
    this._definition.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get definitionInput() {
    return this._definition.internalValue;
  }

  // environment - computed: false, optional: false, required: true
  private _environment?: string; 
  public get environment() {
    return this.getStringAttribute('environment');
  }
  public set environment(value: string) {
    this._environment = value;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // service_name - computed: false, optional: false, required: true
  private _serviceName?: string; 
  public get serviceName() {
    return this.getStringAttribute('service_name');
  }
  public set serviceName(value: string) {
    this._serviceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceNameInput() {
    return this._serviceName;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment awscc_cloudwatch_experiment}
*/
export class CloudwatchExperiment extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_cloudwatch_experiment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the CloudwatchExperiment to import
  * @param importFromId The id of the existing CloudwatchExperiment that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the CloudwatchExperiment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudwatch_experiment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment awscc_cloudwatch_experiment} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options CloudwatchExperimentConfig
  */
  public constructor(scope: Construct, id: string, config: CloudwatchExperimentConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_cloudwatch_experiment',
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
    this._description = config.description;
    this._experimentConfig.internalValue = config.experimentConfig;
    this._experimentType = config.experimentType;
    this._name = config.name;
    this._tags.internalValue = config.tags;
    this._target.internalValue = config.target;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // description - computed: true, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // experiment_config - computed: false, optional: false, required: true
  private _experimentConfig = new CloudwatchExperimentExperimentConfigOutputReference(this, "experiment_config");
  public get experimentConfig() {
    return this._experimentConfig;
  }
  public putExperimentConfig(value: CloudwatchExperimentExperimentConfig) {
    this._experimentConfig.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get experimentConfigInput() {
    return this._experimentConfig.internalValue;
  }

  // experiment_id - computed: true, optional: false, required: false
  public get experimentId() {
    return this.getStringAttribute('experiment_id');
  }

  // experiment_type - computed: false, optional: false, required: true
  private _experimentType?: string; 
  public get experimentType() {
    return this.getStringAttribute('experiment_type');
  }
  public set experimentType(value: string) {
    this._experimentType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get experimentTypeInput() {
    return this._experimentType;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new CloudwatchExperimentTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }
  public putTags(value: CloudwatchExperimentTags[] | cdktn.IResolvable) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
  }

  // target - computed: false, optional: false, required: true
  private _target = new CloudwatchExperimentTargetOutputReference(this, "target");
  public get target() {
    return this._target;
  }
  public putTarget(value: CloudwatchExperimentTarget) {
    this._target.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target.internalValue;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      description: cdktn.stringToTerraform(this._description),
      experiment_config: cloudwatchExperimentExperimentConfigToTerraform(this._experimentConfig.internalValue),
      experiment_type: cdktn.stringToTerraform(this._experimentType),
      name: cdktn.stringToTerraform(this._name),
      tags: cdktn.listMapper(cloudwatchExperimentTagsToTerraform, false)(this._tags.internalValue),
      target: cloudwatchExperimentTargetToTerraform(this._target.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      experiment_config: {
        value: cloudwatchExperimentExperimentConfigToHclTerraform(this._experimentConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "CloudwatchExperimentExperimentConfig",
      },
      experiment_type: {
        value: cdktn.stringToHclTerraform(this._experimentType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.listMapperHcl(cloudwatchExperimentTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "CloudwatchExperimentTagsList",
      },
      target: {
        value: cloudwatchExperimentTargetToHclTerraform(this._target.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "CloudwatchExperimentTarget",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
