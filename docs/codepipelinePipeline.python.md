# `codepipelinePipeline` Submodule <a name="`codepipelinePipeline` Submodule" id="@cdktn/provider-awscc.codepipelinePipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CodepipelinePipeline <a name="CodepipelinePipeline" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline | awscc_codepipeline_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipeline(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  role_arn: str,
  stages: IResolvable | typing.List[CodepipelinePipelineStages],
  artifact_store: CodepipelinePipelineArtifactStore = None,
  artifact_stores: IResolvable | typing.List[CodepipelinePipelineArtifactStores] = None,
  disable_inbound_stage_transitions: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions] = None,
  execution_mode: str = None,
  name: str = None,
  pipeline_type: str = None,
  restart_execution_on_update: bool | IResolvable = None,
  tags: IResolvable | typing.List[CodepipelinePipelineTags] = None,
  triggers: IResolvable | typing.List[CodepipelinePipelineTriggers] = None,
  variables: IResolvable | typing.List[CodepipelinePipelineVariables] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.roleArn">role_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.stages">stages</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]</code> | Represents information about a stage and its definition. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.artifactStore">artifact_store</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.artifactStores">artifact_stores</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]</code> | A mapping of artifactStore objects and their corresponding AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.disableInboundStageTransitions">disable_inbound_stage_transitions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]</code> | Represents the input of a DisableStageTransition action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.executionMode">execution_mode</a></code> | <code>str</code> | The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.pipelineType">pipeline_type</a></code> | <code>str</code> | CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.restartExecutionOnUpdate">restart_execution_on_update</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether to rerun the CodePipeline pipeline after you update it. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]</code> | Specifies the tags applied to the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.triggers">triggers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]</code> | The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.variables">variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]</code> | A list that defines the pipeline variables for a pipeline resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.roleArn"></a>

- *Type:* str

The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `stages`<sup>Required</sup> <a name="stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.stages"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]

Represents information about a stage and its definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stages | CodepipelinePipeline#stages}

---

##### `artifact_store`<sup>Optional</sup> <a name="artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.artifactStore"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `artifact_stores`<sup>Optional</sup> <a name="artifact_stores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.artifactStores"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]

A mapping of artifactStore objects and their corresponding AWS Regions.

There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_stores | CodepipelinePipeline#artifact_stores}

---

##### `disable_inbound_stage_transitions`<sup>Optional</sup> <a name="disable_inbound_stage_transitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.disableInboundStageTransitions"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]

Represents the input of a DisableStageTransition action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#disable_inbound_stage_transitions | CodepipelinePipeline#disable_inbound_stage_transitions}

---

##### `execution_mode`<sup>Optional</sup> <a name="execution_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.executionMode"></a>

- *Type:* str

The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#execution_mode | CodepipelinePipeline#execution_mode}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.name"></a>

- *Type:* str

The name of the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `pipeline_type`<sup>Optional</sup> <a name="pipeline_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.pipelineType"></a>

- *Type:* str

CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pipeline_type | CodepipelinePipeline#pipeline_type}

---

##### `restart_execution_on_update`<sup>Optional</sup> <a name="restart_execution_on_update" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.restartExecutionOnUpdate"></a>

- *Type:* bool | cdktn.IResolvable

Indicates whether to rerun the CodePipeline pipeline after you update it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#restart_execution_on_update | CodepipelinePipeline#restart_execution_on_update}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]

Specifies the tags applied to the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

##### `triggers`<sup>Optional</sup> <a name="triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.triggers"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]

The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#triggers | CodepipelinePipeline#triggers}

---

##### `variables`<sup>Optional</sup> <a name="variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.Initializer.parameter.variables"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]

A list that defines the pipeline variables for a pipeline resource.

Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9@-_]+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#variables | CodepipelinePipeline#variables}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore">put_artifact_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores">put_artifact_stores</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions">put_disable_inbound_stage_transitions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages">put_stages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers">put_triggers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables">put_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStore">reset_artifact_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStores">reset_artifact_stores</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetDisableInboundStageTransitions">reset_disable_inbound_stage_transitions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetExecutionMode">reset_execution_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetPipelineType">reset_pipeline_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetRestartExecutionOnUpdate">reset_restart_execution_on_update</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTriggers">reset_triggers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetVariables">reset_variables</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_artifact_store` <a name="put_artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore"></a>

```python
def put_artifact_store(
  encryption_key: CodepipelinePipelineArtifactStoreEncryptionKey = None,
  location: str = None,
  type: str = None
) -> None
```

###### `encryption_key`<sup>Optional</sup> <a name="encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore.parameter.encryptionKey"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

###### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore.parameter.location"></a>

- *Type:* str

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

###### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStore.parameter.type"></a>

- *Type:* str

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `put_artifact_stores` <a name="put_artifact_stores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores"></a>

```python
def put_artifact_stores(
  value: IResolvable | typing.List[CodepipelinePipelineArtifactStores]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putArtifactStores.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]

---

##### `put_disable_inbound_stage_transitions` <a name="put_disable_inbound_stage_transitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions"></a>

```python
def put_disable_inbound_stage_transitions(
  value: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putDisableInboundStageTransitions.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]

---

##### `put_stages` <a name="put_stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages"></a>

```python
def put_stages(
  value: IResolvable | typing.List[CodepipelinePipelineStages]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putStages.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[CodepipelinePipelineTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]

---

##### `put_triggers` <a name="put_triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers"></a>

```python
def put_triggers(
  value: IResolvable | typing.List[CodepipelinePipelineTriggers]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putTriggers.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]

---

##### `put_variables` <a name="put_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables"></a>

```python
def put_variables(
  value: IResolvable | typing.List[CodepipelinePipelineVariables]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.putVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]

---

##### `reset_artifact_store` <a name="reset_artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStore"></a>

```python
def reset_artifact_store() -> None
```

##### `reset_artifact_stores` <a name="reset_artifact_stores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetArtifactStores"></a>

```python
def reset_artifact_stores() -> None
```

##### `reset_disable_inbound_stage_transitions` <a name="reset_disable_inbound_stage_transitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetDisableInboundStageTransitions"></a>

```python
def reset_disable_inbound_stage_transitions() -> None
```

##### `reset_execution_mode` <a name="reset_execution_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetExecutionMode"></a>

```python
def reset_execution_mode() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_pipeline_type` <a name="reset_pipeline_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetPipelineType"></a>

```python
def reset_pipeline_type() -> None
```

##### `reset_restart_execution_on_update` <a name="reset_restart_execution_on_update" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetRestartExecutionOnUpdate"></a>

```python
def reset_restart_execution_on_update() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_triggers` <a name="reset_triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetTriggers"></a>

```python
def reset_triggers() -> None
```

##### `reset_variables` <a name="reset_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.resetVariables"></a>

```python
def reset_variables() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a CodepipelinePipeline resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipeline.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipeline.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipeline.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipeline.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a CodepipelinePipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the CodepipelinePipeline to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing CodepipelinePipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CodepipelinePipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore">artifact_store</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores">artifact_stores</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions">disable_inbound_stage_transitions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages">stages</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers">triggers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables">variables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version">version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput">artifact_store_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput">artifact_stores_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput">disable_inbound_stage_transitions_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput">execution_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput">pipeline_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput">restart_execution_on_update_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput">role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput">stages_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput">triggers_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput">variables_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode">execution_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType">pipeline_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate">restart_execution_on_update</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `artifact_store`<sup>Required</sup> <a name="artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStore"></a>

```python
artifact_store: CodepipelinePipelineArtifactStoreOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `artifact_stores`<sup>Required</sup> <a name="artifact_stores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStores"></a>

```python
artifact_stores: CodepipelinePipelineArtifactStoresList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList">CodepipelinePipelineArtifactStoresList</a>

---

##### `disable_inbound_stage_transitions`<sup>Required</sup> <a name="disable_inbound_stage_transitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitions"></a>

```python
disable_inbound_stage_transitions: CodepipelinePipelineDisableInboundStageTransitionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList">CodepipelinePipelineDisableInboundStageTransitionsList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `stages`<sup>Required</sup> <a name="stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stages"></a>

```python
stages: CodepipelinePipelineStagesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList">CodepipelinePipelineStagesList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tags"></a>

```python
tags: CodepipelinePipelineTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList">CodepipelinePipelineTagsList</a>

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggers"></a>

```python
triggers: CodepipelinePipelineTriggersList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList">CodepipelinePipelineTriggersList</a>

---

##### `variables`<sup>Required</sup> <a name="variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variables"></a>

```python
variables: CodepipelinePipelineVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList">CodepipelinePipelineVariablesList</a>

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.version"></a>

```python
version: str
```

- *Type:* str

---

##### `artifact_store_input`<sup>Optional</sup> <a name="artifact_store_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoreInput"></a>

```python
artifact_store_input: IResolvable | CodepipelinePipelineArtifactStore
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---

##### `artifact_stores_input`<sup>Optional</sup> <a name="artifact_stores_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.artifactStoresInput"></a>

```python
artifact_stores_input: IResolvable | typing.List[CodepipelinePipelineArtifactStores]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]

---

##### `disable_inbound_stage_transitions_input`<sup>Optional</sup> <a name="disable_inbound_stage_transitions_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.disableInboundStageTransitionsInput"></a>

```python
disable_inbound_stage_transitions_input: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]

---

##### `execution_mode_input`<sup>Optional</sup> <a name="execution_mode_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionModeInput"></a>

```python
execution_mode_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `pipeline_type_input`<sup>Optional</sup> <a name="pipeline_type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineTypeInput"></a>

```python
pipeline_type_input: str
```

- *Type:* str

---

##### `restart_execution_on_update_input`<sup>Optional</sup> <a name="restart_execution_on_update_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdateInput"></a>

```python
restart_execution_on_update_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `role_arn_input`<sup>Optional</sup> <a name="role_arn_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArnInput"></a>

```python
role_arn_input: str
```

- *Type:* str

---

##### `stages_input`<sup>Optional</sup> <a name="stages_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.stagesInput"></a>

```python
stages_input: IResolvable | typing.List[CodepipelinePipelineStages]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[CodepipelinePipelineTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]

---

##### `triggers_input`<sup>Optional</sup> <a name="triggers_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.triggersInput"></a>

```python
triggers_input: IResolvable | typing.List[CodepipelinePipelineTriggers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]

---

##### `variables_input`<sup>Optional</sup> <a name="variables_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.variablesInput"></a>

```python
variables_input: IResolvable | typing.List[CodepipelinePipelineVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]

---

##### `execution_mode`<sup>Required</sup> <a name="execution_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.executionMode"></a>

```python
execution_mode: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `pipeline_type`<sup>Required</sup> <a name="pipeline_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.pipelineType"></a>

```python
pipeline_type: str
```

- *Type:* str

---

##### `restart_execution_on_update`<sup>Required</sup> <a name="restart_execution_on_update" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.restartExecutionOnUpdate"></a>

```python
restart_execution_on_update: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipeline.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### CodepipelinePipelineArtifactStore <a name="CodepipelinePipelineArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStore(
  encryption_key: CodepipelinePipelineArtifactStoreEncryptionKey = None,
  location: str = None,
  type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey">encryption_key</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location">location</a></code> | <code>str</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type">type</a></code> | <code>str</code> | The type of the artifact store, such as S3. |

---

##### `encryption_key`<sup>Optional</sup> <a name="encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.encryptionKey"></a>

```python
encryption_key: CodepipelinePipelineArtifactStoreEncryptionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.location"></a>

```python
location: str
```

- *Type:* str

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore.property.type"></a>

```python
type: str
```

- *Type:* str

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey(
  id: str = None,
  type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id">id</a></code> | <code>str</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type">type</a></code> | <code>str</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.id"></a>

```python
id: str
```

- *Type:* str

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey.property.type"></a>

```python
type: str
```

- *Type:* str

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStores <a name="CodepipelinePipelineArtifactStores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStores(
  artifact_store: CodepipelinePipelineArtifactStoresArtifactStore = None,
  region: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore">artifact_store</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region">region</a></code> | <code>str</code> | The action declaration's AWS Region, such as us-east-1. |

---

##### `artifact_store`<sup>Optional</sup> <a name="artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.artifactStore"></a>

```python
artifact_store: CodepipelinePipelineArtifactStoresArtifactStore
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores.property.region"></a>

```python
region: str
```

- *Type:* str

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

### CodepipelinePipelineArtifactStoresArtifactStore <a name="CodepipelinePipelineArtifactStoresArtifactStore" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore(
  encryption_key: CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey = None,
  location: str = None,
  type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey">encryption_key</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a></code> | Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location">location</a></code> | <code>str</code> | The S3 bucket used for storing the artifacts for a pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type">type</a></code> | <code>str</code> | The type of the artifact store, such as S3. |

---

##### `encryption_key`<sup>Optional</sup> <a name="encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.encryptionKey"></a>

```python
encryption_key: CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.location"></a>

```python
location: str
```

- *Type:* str

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore.property.type"></a>

```python
type: str
```

- *Type:* str

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey <a name="CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey(
  id: str = None,
  type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id">id</a></code> | <code>str</code> | The ID used to identify the key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type">type</a></code> | <code>str</code> | The type of encryption key, such as an AWS KMS key. |

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.id"></a>

```python
id: str
```

- *Type:* str

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey.property.type"></a>

```python
type: str
```

- *Type:* str

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineConfig <a name="CodepipelinePipelineConfig" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  role_arn: str,
  stages: IResolvable | typing.List[CodepipelinePipelineStages],
  artifact_store: CodepipelinePipelineArtifactStore = None,
  artifact_stores: IResolvable | typing.List[CodepipelinePipelineArtifactStores] = None,
  disable_inbound_stage_transitions: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions] = None,
  execution_mode: str = None,
  name: str = None,
  pipeline_type: str = None,
  restart_execution_on_update: bool | IResolvable = None,
  tags: IResolvable | typing.List[CodepipelinePipelineTags] = None,
  triggers: IResolvable | typing.List[CodepipelinePipelineTriggers] = None,
  variables: IResolvable | typing.List[CodepipelinePipelineVariables] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn">role_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages">stages</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]</code> | Represents information about a stage and its definition. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore">artifact_store</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | The S3 bucket where artifacts for the pipeline are stored. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores">artifact_stores</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]</code> | A mapping of artifactStore objects and their corresponding AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions">disable_inbound_stage_transitions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]</code> | Represents the input of a DisableStageTransition action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode">execution_mode</a></code> | <code>str</code> | The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name">name</a></code> | <code>str</code> | The name of the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType">pipeline_type</a></code> | <code>str</code> | CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate">restart_execution_on_update</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether to rerun the CodePipeline pipeline after you update it. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]</code> | Specifies the tags applied to the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers">triggers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]</code> | The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables">variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]</code> | A list that defines the pipeline variables for a pipeline resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `stages`<sup>Required</sup> <a name="stages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.stages"></a>

```python
stages: IResolvable | typing.List[CodepipelinePipelineStages]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]

Represents information about a stage and its definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stages | CodepipelinePipeline#stages}

---

##### `artifact_store`<sup>Optional</sup> <a name="artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStore"></a>

```python
artifact_store: CodepipelinePipelineArtifactStore
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

The S3 bucket where artifacts for the pipeline are stored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_store | CodepipelinePipeline#artifact_store}

---

##### `artifact_stores`<sup>Optional</sup> <a name="artifact_stores" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.artifactStores"></a>

```python
artifact_stores: IResolvable | typing.List[CodepipelinePipelineArtifactStores]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]

A mapping of artifactStore objects and their corresponding AWS Regions.

There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#artifact_stores | CodepipelinePipeline#artifact_stores}

---

##### `disable_inbound_stage_transitions`<sup>Optional</sup> <a name="disable_inbound_stage_transitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.disableInboundStageTransitions"></a>

```python
disable_inbound_stage_transitions: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]

Represents the input of a DisableStageTransition action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#disable_inbound_stage_transitions | CodepipelinePipeline#disable_inbound_stage_transitions}

---

##### `execution_mode`<sup>Optional</sup> <a name="execution_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.executionMode"></a>

```python
execution_mode: str
```

- *Type:* str

The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#execution_mode | CodepipelinePipeline#execution_mode}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `pipeline_type`<sup>Optional</sup> <a name="pipeline_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.pipelineType"></a>

```python
pipeline_type: str
```

- *Type:* str

CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pipeline_type | CodepipelinePipeline#pipeline_type}

---

##### `restart_execution_on_update`<sup>Optional</sup> <a name="restart_execution_on_update" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.restartExecutionOnUpdate"></a>

```python
restart_execution_on_update: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Indicates whether to rerun the CodePipeline pipeline after you update it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#restart_execution_on_update | CodepipelinePipeline#restart_execution_on_update}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[CodepipelinePipelineTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]

Specifies the tags applied to the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

##### `triggers`<sup>Optional</sup> <a name="triggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.triggers"></a>

```python
triggers: IResolvable | typing.List[CodepipelinePipelineTriggers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]

The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#triggers | CodepipelinePipeline#triggers}

---

##### `variables`<sup>Optional</sup> <a name="variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineConfig.property.variables"></a>

```python
variables: IResolvable | typing.List[CodepipelinePipelineVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]

A list that defines the pipeline variables for a pipeline resource.

Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9@-_]+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#variables | CodepipelinePipeline#variables}

---

### CodepipelinePipelineDisableInboundStageTransitions <a name="CodepipelinePipelineDisableInboundStageTransitions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions(
  reason: str = None,
  stage_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason">reason</a></code> | <code>str</code> | The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName">stage_name</a></code> | <code>str</code> | The name of the stage where you want to disable the inbound or outbound transition of artifacts. |

---

##### `reason`<sup>Optional</sup> <a name="reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.reason"></a>

```python
reason: str
```

- *Type:* str

The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests.

This message is displayed in the pipeline console UI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#reason | CodepipelinePipeline#reason}

---

##### `stage_name`<sup>Optional</sup> <a name="stage_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions.property.stageName"></a>

```python
stage_name: str
```

- *Type:* str

The name of the stage where you want to disable the inbound or outbound transition of artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#stage_name | CodepipelinePipeline#stage_name}

---

### CodepipelinePipelineStages <a name="CodepipelinePipelineStages" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStages(
  actions: IResolvable | typing.List[CodepipelinePipelineStagesActions],
  name: str,
  before_entry: CodepipelinePipelineStagesBeforeEntry = None,
  blockers: IResolvable | typing.List[CodepipelinePipelineStagesBlockers] = None,
  on_failure: CodepipelinePipelineStagesOnFailure = None,
  on_success: CodepipelinePipelineStagesOnSuccess = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions">actions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions \| CodepipelinePipeline#actions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name">name</a></code> | <code>str</code> | The name of the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry">before_entry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a></code> | The method to use before stage runs. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers">blockers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers \| CodepipelinePipeline#blockers}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure">on_failure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | The method to use when a stage has not completed successfully. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess">on_success</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | The method to use when a stage has completed successfully. |

---

##### `actions`<sup>Required</sup> <a name="actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.actions"></a>

```python
actions: IResolvable | typing.List[CodepipelinePipelineStagesActions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#actions | CodepipelinePipeline#actions}.

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `before_entry`<sup>Optional</sup> <a name="before_entry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.beforeEntry"></a>

```python
before_entry: CodepipelinePipelineStagesBeforeEntry
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

The method to use before stage runs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#before_entry | CodepipelinePipeline#before_entry}

---

##### `blockers`<sup>Optional</sup> <a name="blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.blockers"></a>

```python
blockers: IResolvable | typing.List[CodepipelinePipelineStagesBlockers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#blockers | CodepipelinePipeline#blockers}.

---

##### `on_failure`<sup>Optional</sup> <a name="on_failure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onFailure"></a>

```python
on_failure: CodepipelinePipelineStagesOnFailure
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

The method to use when a stage has not completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_failure | CodepipelinePipeline#on_failure}

---

##### `on_success`<sup>Optional</sup> <a name="on_success" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages.property.onSuccess"></a>

```python
on_success: CodepipelinePipelineStagesOnSuccess
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

The method to use when a stage has completed successfully.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#on_success | CodepipelinePipeline#on_success}

---

### CodepipelinePipelineStagesActions <a name="CodepipelinePipelineStagesActions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActions(
  action_type_id: CodepipelinePipelineStagesActionsActionTypeId,
  name: str,
  commands: typing.List[str] = None,
  configuration: str = None,
  environment_variables: IResolvable | typing.List[CodepipelinePipelineStagesActionsEnvironmentVariables] = None,
  input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesActionsInputArtifacts] = None,
  namespace: str = None,
  output_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesActionsOutputArtifacts] = None,
  output_variables: typing.List[str] = None,
  region: str = None,
  role_arn: str = None,
  run_order: typing.Union[int, float] = None,
  timeout_in_minutes: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId">action_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | Represents information about an action type. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name">name</a></code> | <code>str</code> | The action declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands">commands</a></code> | <code>typing.List[str]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration">configuration</a></code> | <code>str</code> | The action's configuration. These are key-value pairs that specify input values for an action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]</code> | The list of environment variables that are input to a compute based action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts">input_artifacts</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace">namespace</a></code> | <code>str</code> | The variable namespace associated with the action. All variables produced as output by this action fall under this namespace. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts">output_artifacts</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts \| CodepipelinePipeline#output_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables">output_variables</a></code> | <code>typing.List[str]</code> | The list of variables that are to be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region">region</a></code> | <code>str</code> | The action declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn">role_arn</a></code> | <code>str</code> | The ARN of the IAM service role that performs the declared action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder">run_order</a></code> | <code>typing.Union[int, float]</code> | The order in which actions are run. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes">timeout_in_minutes</a></code> | <code>typing.Union[int, float]</code> | A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType. |

---

##### `action_type_id`<sup>Required</sup> <a name="action_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.actionTypeId"></a>

```python
action_type_id: CodepipelinePipelineStagesActionsActionTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

Represents information about an action type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#action_type_id | CodepipelinePipeline#action_type_id}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.name"></a>

```python
name: str
```

- *Type:* str

The action declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `commands`<sup>Optional</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `configuration`<sup>Optional</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

The action's configuration. These are key-value pairs that specify input values for an action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.environmentVariables"></a>

```python
environment_variables: IResolvable | typing.List[CodepipelinePipelineStagesActionsEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]

The list of environment variables that are input to a compute based action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#environment_variables | CodepipelinePipeline#environment_variables}

---

##### `input_artifacts`<sup>Optional</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.inputArtifacts"></a>

```python
input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesActionsInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `namespace`<sup>Optional</sup> <a name="namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.namespace"></a>

```python
namespace: str
```

- *Type:* str

The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#namespace | CodepipelinePipeline#namespace}

---

##### `output_artifacts`<sup>Optional</sup> <a name="output_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputArtifacts"></a>

```python
output_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesActionsOutputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_artifacts | CodepipelinePipeline#output_artifacts}.

---

##### `output_variables`<sup>Optional</sup> <a name="output_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.outputVariables"></a>

```python
output_variables: typing.List[str]
```

- *Type:* typing.List[str]

The list of variables that are to be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#output_variables | CodepipelinePipeline#output_variables}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.region"></a>

```python
region: str
```

- *Type:* str

The action declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The ARN of the IAM service role that performs the declared action.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `run_order`<sup>Optional</sup> <a name="run_order" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.runOrder"></a>

```python
run_order: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The order in which actions are run.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#run_order | CodepipelinePipeline#run_order}

---

##### `timeout_in_minutes`<sup>Optional</sup> <a name="timeout_in_minutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions.property.timeoutInMinutes"></a>

```python
timeout_in_minutes: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

A timeout duration in minutes that can be applied against the ActionType?s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#timeout_in_minutes | CodepipelinePipeline#timeout_in_minutes}

---

### CodepipelinePipelineStagesActionsActionTypeId <a name="CodepipelinePipelineStagesActionsActionTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId(
  category: str,
  owner: str,
  provider: str,
  version: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category">category</a></code> | <code>str</code> | A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner">owner</a></code> | <code>str</code> | The creator of the action being called. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider">provider</a></code> | <code>str</code> | The provider of the service being called by the action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version">version</a></code> | <code>str</code> | A string that describes the action version. |

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.category"></a>

```python
category: str
```

- *Type:* str

A category defines what kind of action can be taken in the stage, and constrains the provider type for the action.

Valid categories are limited to one of the values below.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.owner"></a>

```python
owner: str
```

- *Type:* str

The creator of the action being called.

There are three valid values for the Owner field in the action category section within your pipeline structure: AWS, ThirdParty, and Custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.provider"></a>

```python
provider: str
```

- *Type:* str

The provider of the service being called by the action.

Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as CodeDeploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId.property.version"></a>

```python
version: str
```

- *Type:* str

A string that describes the action version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesActionsEnvironmentVariables <a name="CodepipelinePipelineStagesActionsEnvironmentVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables(
  name: str = None,
  type: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name">name</a></code> | <code>str</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type">type</a></code> | <code>str</code> | The type of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value">value</a></code> | <code>str</code> | The value of the environment variable. |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.type"></a>

```python
type: str
```

- *Type:* str

The type of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables.property.value"></a>

```python
value: str
```

- *Type:* str

The value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineStagesActionsInputArtifacts <a name="CodepipelinePipelineStagesActionsInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts(
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name">name</a></code> | <code>str</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesActionsOutputArtifacts <a name="CodepipelinePipelineStagesActionsOutputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts(
  files: typing.List[str] = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files">files</a></code> | <code>typing.List[str]</code> | The files that you want to associate with the output artifact that will be exported from the compute action. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name">name</a></code> | <code>str</code> | The name of the output of an artifact, such as "My App". |

---

##### `files`<sup>Optional</sup> <a name="files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.files"></a>

```python
files: typing.List[str]
```

- *Type:* typing.List[str]

The files that you want to associate with the output artifact that will be exported from the compute action.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#files | CodepipelinePipeline#files}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the output of an artifact, such as "My App".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntry <a name="CodepipelinePipelineStagesBeforeEntry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditions] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions">conditions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions">CodepipelinePipelineStagesBeforeEntryConditions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry.property.conditions"></a>

```python
conditions: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions">CodepipelinePipelineStagesBeforeEntryConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesBeforeEntryConditions <a name="CodepipelinePipelineStagesBeforeEntryConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions(
  result: str = None,
  rules: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditionsRules] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result">result</a></code> | <code>str</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules">rules</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules">CodepipelinePipelineStagesBeforeEntryConditionsRules</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `result`<sup>Optional</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.result"></a>

```python
result: str
```

- *Type:* str

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `rules`<sup>Optional</sup> <a name="rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions.property.rules"></a>

```python
rules: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditionsRules]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules">CodepipelinePipelineStagesBeforeEntryConditionsRules</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesBeforeEntryConditionsRules <a name="CodepipelinePipelineStagesBeforeEntryConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules(
  commands: typing.List[str] = None,
  configuration: str = None,
  input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts] = None,
  name: str = None,
  region: str = None,
  role_arn: str = None,
  rule_type_id: CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands">commands</a></code> | <code>typing.List[str]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration">configuration</a></code> | <code>str</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts">input_artifacts</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts">CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name">name</a></code> | <code>str</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region">region</a></code> | <code>str</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn">role_arn</a></code> | <code>str</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId">rule_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `commands`<sup>Optional</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `configuration`<sup>Optional</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `input_artifacts`<sup>Optional</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.inputArtifacts"></a>

```python
input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts">CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.name"></a>

```python
name: str
```

- *Type:* str

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.region"></a>

```python
region: str
```

- *Type:* str

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `rule_type_id`<sup>Optional</sup> <a name="rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRules.property.ruleTypeId"></a>

```python
rule_type_id: CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId">CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts(
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name">name</a></code> | <code>str</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesInputArtifacts.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId(
  category: str = None,
  owner: str = None,
  provider: str = None,
  version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category">category</a></code> | <code>str</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner">owner</a></code> | <code>str</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider">provider</a></code> | <code>str</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version">version</a></code> | <code>str</code> | A string that describes the rule version. |

---

##### `category`<sup>Optional</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.category"></a>

```python
category: str
```

- *Type:* str

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.owner"></a>

```python
owner: str
```

- *Type:* str

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.provider"></a>

```python
provider: str
```

- *Type:* str

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditionsRulesRuleTypeId.property.version"></a>

```python
version: str
```

- *Type:* str

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesBlockers <a name="CodepipelinePipelineStagesBlockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBlockers(
  name: str = None,
  type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name">name</a></code> | <code>str</code> | Reserved for future use. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type">type</a></code> | <code>str</code> | Reserved for future use. |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.name"></a>

```python
name: str
```

- *Type:* str

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers.property.type"></a>

```python
type: str
```

- *Type:* str

Reserved for future use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

### CodepipelinePipelineStagesOnFailure <a name="CodepipelinePipelineStagesOnFailure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailure(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions] = None,
  result: str = None,
  retry_configuration: CodepipelinePipelineStagesOnFailureRetryConfiguration = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions">conditions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result">result</a></code> | <code>str</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration">retry_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | The configuration that specifies the retry configuration for a stage. |

---

##### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.conditions"></a>

```python
conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

##### `result`<sup>Optional</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.result"></a>

```python
result: str
```

- *Type:* str

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `retry_configuration`<sup>Optional</sup> <a name="retry_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure.property.retryConfiguration"></a>

```python
retry_configuration: CodepipelinePipelineStagesOnFailureRetryConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

The configuration that specifies the retry configuration for a stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_configuration | CodepipelinePipeline#retry_configuration}

---

### CodepipelinePipelineStagesOnFailureConditions <a name="CodepipelinePipelineStagesOnFailureConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions(
  result: str = None,
  rules: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRules] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result">result</a></code> | <code>str</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules">rules</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `result`<sup>Optional</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.result"></a>

```python
result: str
```

- *Type:* str

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `rules`<sup>Optional</sup> <a name="rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions.property.rules"></a>

```python
rules: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRules]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnFailureConditionsRules <a name="CodepipelinePipelineStagesOnFailureConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules(
  commands: typing.List[str] = None,
  configuration: str = None,
  input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts] = None,
  name: str = None,
  region: str = None,
  role_arn: str = None,
  rule_type_id: CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands">commands</a></code> | <code>typing.List[str]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration">configuration</a></code> | <code>str</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts">input_artifacts</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name">name</a></code> | <code>str</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region">region</a></code> | <code>str</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn">role_arn</a></code> | <code>str</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId">rule_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `commands`<sup>Optional</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `configuration`<sup>Optional</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `input_artifacts`<sup>Optional</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.inputArtifacts"></a>

```python
input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.name"></a>

```python
name: str
```

- *Type:* str

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.region"></a>

```python
region: str
```

- *Type:* str

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `rule_type_id`<sup>Optional</sup> <a name="rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules.property.ruleTypeId"></a>

```python
rule_type_id: CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts(
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name">name</a></code> | <code>str</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId(
  category: str = None,
  owner: str = None,
  provider: str = None,
  version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category">category</a></code> | <code>str</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner">owner</a></code> | <code>str</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider">provider</a></code> | <code>str</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version">version</a></code> | <code>str</code> | A string that describes the rule version. |

---

##### `category`<sup>Optional</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.category"></a>

```python
category: str
```

- *Type:* str

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.owner"></a>

```python
owner: str
```

- *Type:* str

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.provider"></a>

```python
provider: str
```

- *Type:* str

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId.property.version"></a>

```python
version: str
```

- *Type:* str

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineStagesOnFailureRetryConfiguration <a name="CodepipelinePipelineStagesOnFailureRetryConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration(
  retry_mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode">retry_mode</a></code> | <code>str</code> | The specified retry mode type for the given stage. |

---

##### `retry_mode`<sup>Optional</sup> <a name="retry_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration.property.retryMode"></a>

```python
retry_mode: str
```

- *Type:* str

The specified retry mode type for the given stage.

FAILED_ACTIONS will retry only the failed actions. ALL_ACTIONS will retry both failed and successful

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_mode | CodepipelinePipeline#retry_mode}

---

### CodepipelinePipelineStagesOnSuccess <a name="CodepipelinePipelineStagesOnSuccess" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccess(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditions] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions">conditions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions \| CodepipelinePipeline#conditions}. |

---

##### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess.property.conditions"></a>

```python
conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

### CodepipelinePipelineStagesOnSuccessConditions <a name="CodepipelinePipelineStagesOnSuccessConditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions(
  result: str = None,
  rules: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditionsRules] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result">result</a></code> | <code>str</code> | The specified result for when the failure conditions are met, such as rolling back the stage. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules">rules</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules">CodepipelinePipelineStagesOnSuccessConditionsRules</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules \| CodepipelinePipeline#rules}. |

---

##### `result`<sup>Optional</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.result"></a>

```python
result: str
```

- *Type:* str

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

##### `rules`<sup>Optional</sup> <a name="rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions.property.rules"></a>

```python
rules: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditionsRules]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules">CodepipelinePipelineStagesOnSuccessConditionsRules</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rules | CodepipelinePipeline#rules}.

---

### CodepipelinePipelineStagesOnSuccessConditionsRules <a name="CodepipelinePipelineStagesOnSuccessConditionsRules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules(
  commands: typing.List[str] = None,
  configuration: str = None,
  input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts] = None,
  name: str = None,
  region: str = None,
  role_arn: str = None,
  rule_type_id: CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands">commands</a></code> | <code>typing.List[str]</code> | The shell commands to run with your compute action in CodePipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration">configuration</a></code> | <code>str</code> | The rule's configuration. These are key-value pairs that specify input values for a rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts">input_artifacts</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts \| CodepipelinePipeline#input_artifacts}. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name">name</a></code> | <code>str</code> | The rule declaration's name. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region">region</a></code> | <code>str</code> | The rule declaration's AWS Region, such as us-east-1. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn">role_arn</a></code> | <code>str</code> | The ARN of the IAM service role that performs the declared rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId">rule_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a></code> | Represents information about a rule type. |

---

##### `commands`<sup>Optional</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

The shell commands to run with your compute action in CodePipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#commands | CodepipelinePipeline#commands}

---

##### `configuration`<sup>Optional</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

The rule's configuration. These are key-value pairs that specify input values for a rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#configuration | CodepipelinePipeline#configuration}

---

##### `input_artifacts`<sup>Optional</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.inputArtifacts"></a>

```python
input_artifacts: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#input_artifacts | CodepipelinePipeline#input_artifacts}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.name"></a>

```python
name: str
```

- *Type:* str

The rule declaration's name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.region"></a>

```python
region: str
```

- *Type:* str

The rule declaration's AWS Region, such as us-east-1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#region | CodepipelinePipeline#region}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

The ARN of the IAM service role that performs the declared rule.

This is assumed through the roleArn for the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#role_arn | CodepipelinePipeline#role_arn}

---

##### `rule_type_id`<sup>Optional</sup> <a name="rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRules.property.ruleTypeId"></a>

```python
rule_type_id: CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId</a>

Represents information about a rule type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#rule_type_id | CodepipelinePipeline#rule_type_id}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts(
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name">name</a></code> | <code>str</code> | The name of the artifact to be worked on (for example, "My App"). |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesInputArtifacts.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the artifact to be worked on (for example, "My App").

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

### CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId <a name="CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId(
  category: str = None,
  owner: str = None,
  provider: str = None,
  version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category">category</a></code> | <code>str</code> | A category for the provider type for the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner">owner</a></code> | <code>str</code> | The creator of the rule being called. Only AWS is supported. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider">provider</a></code> | <code>str</code> | The provider of the service being called by the rule. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version">version</a></code> | <code>str</code> | A string that describes the rule version. |

---

##### `category`<sup>Optional</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.category"></a>

```python
category: str
```

- *Type:* str

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.owner"></a>

```python
owner: str
```

- *Type:* str

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.provider"></a>

```python
provider: str
```

- *Type:* str

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditionsRulesRuleTypeId.property.version"></a>

```python
version: str
```

- *Type:* str

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

### CodepipelinePipelineTags <a name="CodepipelinePipelineTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key">key</a></code> | <code>str</code> | The tag's key. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value">value</a></code> | <code>str</code> | The tag's value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.key"></a>

```python
key: str
```

- *Type:* str

The tag's key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#key | CodepipelinePipeline#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags.property.value"></a>

```python
value: str
```

- *Type:* str

The tag's value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#value | CodepipelinePipeline#value}

---

### CodepipelinePipelineTriggers <a name="CodepipelinePipelineTriggers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggers(
  git_configuration: CodepipelinePipelineTriggersGitConfiguration = None,
  provider_type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration">git_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | A type of trigger configuration for Git-based source actions. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType">provider_type</a></code> | <code>str</code> | The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration. |

---

##### `git_configuration`<sup>Optional</sup> <a name="git_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.gitConfiguration"></a>

```python
git_configuration: CodepipelinePipelineTriggersGitConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

A type of trigger configuration for Git-based source actions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#git_configuration | CodepipelinePipeline#git_configuration}

---

##### `provider_type`<sup>Optional</sup> <a name="provider_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers.property.providerType"></a>

```python
provider_type: str
```

- *Type:* str

The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider_type | CodepipelinePipeline#provider_type}

---

### CodepipelinePipelineTriggersGitConfiguration <a name="CodepipelinePipelineTriggersGitConfiguration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration(
  pull_request: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest] = None,
  push: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush] = None,
  source_action_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest">pull_request</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]</code> | The field where the repository event that will start the pipeline is specified as pull requests. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push">push</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]</code> | The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName">source_action_name</a></code> | <code>str</code> | The name of the pipeline source action where the trigger configuration, such as Git tags, is specified. |

---

##### `pull_request`<sup>Optional</sup> <a name="pull_request" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.pullRequest"></a>

```python
pull_request: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]

The field where the repository event that will start the pipeline is specified as pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pull_request | CodepipelinePipeline#pull_request}

---

##### `push`<sup>Optional</sup> <a name="push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.push"></a>

```python
push: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]

The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#push | CodepipelinePipeline#push}

---

##### `source_action_name`<sup>Optional</sup> <a name="source_action_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration.property.sourceActionName"></a>

```python
source_action_name: str
```

- *Type:* str

The name of the pipeline source action where the trigger configuration, such as Git tags, is specified.

The trigger configuration will start the pipeline upon the specified change only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#source_action_name | CodepipelinePipeline#source_action_name}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequest <a name="CodepipelinePipelineTriggersGitConfigurationPullRequest" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest(
  branches: CodepipelinePipelineTriggersGitConfigurationPullRequestBranches = None,
  events: typing.List[str] = None,
  file_paths: CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches">branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events">events</a></code> | <code>typing.List[str]</code> | The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths">file_paths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |

---

##### `branches`<sup>Optional</sup> <a name="branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.branches"></a>

```python
branches: CodepipelinePipelineTriggersGitConfigurationPullRequestBranches
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `events`<sup>Optional</sup> <a name="events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.events"></a>

```python
events: typing.List[str]
```

- *Type:* typing.List[str]

The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#events | CodepipelinePipeline#events}

---

##### `file_paths`<sup>Optional</sup> <a name="file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest.property.filePaths"></a>

```python
file_paths: CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestBranches <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes">includes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes">includes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPush <a name="CodepipelinePipelineTriggersGitConfigurationPush" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush(
  branches: CodepipelinePipelineTriggersGitConfigurationPushBranches = None,
  file_paths: CodepipelinePipelineTriggersGitConfigurationPushFilePaths = None,
  tags: CodepipelinePipelineTriggersGitConfigurationPushTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches">branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a></code> | The Git repository branches specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths">file_paths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a></code> | The Git repository file paths specified as filter criteria to start the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline. |

---

##### `branches`<sup>Optional</sup> <a name="branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.branches"></a>

```python
branches: CodepipelinePipelineTriggersGitConfigurationPushBranches
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

The Git repository branches specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#branches | CodepipelinePipeline#branches}

---

##### `file_paths`<sup>Optional</sup> <a name="file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.filePaths"></a>

```python
file_paths: CodepipelinePipelineTriggersGitConfigurationPushFilePaths
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

The Git repository file paths specified as filter criteria to start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#file_paths | CodepipelinePipeline#file_paths}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush.property.tags"></a>

```python
tags: CodepipelinePipelineTriggersGitConfigurationPushTags
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#tags | CodepipelinePipeline#tags}

---

### CodepipelinePipelineTriggersGitConfigurationPushBranches <a name="CodepipelinePipelineTriggersGitConfigurationPushBranches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes">includes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushFilePaths <a name="CodepipelinePipelineTriggersGitConfigurationPushFilePaths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes">includes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline. |

---

##### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineTriggersGitConfigurationPushTags <a name="CodepipelinePipelineTriggersGitConfigurationPushTags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes">includes</a></code> | <code>typing.List[str]</code> | The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline. |

---

##### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

##### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

### CodepipelinePipelineVariables <a name="CodepipelinePipelineVariables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineVariables(
  default_value: str = None,
  description: str = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue">default_value</a></code> | <code>str</code> | The value of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description">description</a></code> | <code>str</code> | The description of a pipeline-level variable. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name">name</a></code> | <code>str</code> | The name of a pipeline-level variable. |

---

##### `default_value`<sup>Optional</sup> <a name="default_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.defaultValue"></a>

```python
default_value: str
```

- *Type:* str

The value of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#default_value | CodepipelinePipeline#default_value}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.description"></a>

```python
description: str
```

- *Type:* str

The description of a pipeline-level variable.

It's used to add additional context about the variable, and not being used at time when pipeline executes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#description | CodepipelinePipeline#description}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables.property.name"></a>

```python
name: str
```

- *Type:* str

The name of a pipeline-level variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#name | CodepipelinePipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference <a name="CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetType">reset_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_id` <a name="reset_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.resetType"></a>

```python
def reset_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineArtifactStoreEncryptionKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---


### CodepipelinePipelineArtifactStoreOutputReference <a name="CodepipelinePipelineArtifactStoreOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey">put_encryption_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetEncryptionKey">reset_encryption_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetLocation">reset_location</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetType">reset_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_encryption_key` <a name="put_encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey"></a>

```python
def put_encryption_key(
  id: str = None,
  type: str = None
) -> None
```

###### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey.parameter.id"></a>

- *Type:* str

The ID used to identify the key.

For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#id | CodepipelinePipeline#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

###### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.putEncryptionKey.parameter.type"></a>

- *Type:* str

The type of encryption key, such as an AWS KMS key.

When creating or updating a pipeline, the value must be set to 'KMS'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `reset_encryption_key` <a name="reset_encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetEncryptionKey"></a>

```python
def reset_encryption_key() -> None
```

##### `reset_location` <a name="reset_location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetLocation"></a>

```python
def reset_location() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.resetType"></a>

```python
def reset_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey">encryption_key</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput">encryption_key_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput">location_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location">location</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `encryption_key`<sup>Required</sup> <a name="encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKey"></a>

```python
encryption_key: CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference">CodepipelinePipelineArtifactStoreEncryptionKeyOutputReference</a>

---

##### `encryption_key_input`<sup>Optional</sup> <a name="encryption_key_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.encryptionKeyInput"></a>

```python
encryption_key_input: IResolvable | CodepipelinePipelineArtifactStoreEncryptionKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoreEncryptionKey</a>

---

##### `location_input`<sup>Optional</sup> <a name="location_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.locationInput"></a>

```python
location_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.location"></a>

```python
location: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineArtifactStore
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStore">CodepipelinePipelineArtifactStore</a>

---


### CodepipelinePipelineArtifactStoresList <a name="CodepipelinePipelineArtifactStoresList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoresList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineArtifactStoresOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineArtifactStores]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>]

---


### CodepipelinePipelineArtifactStoresOutputReference <a name="CodepipelinePipelineArtifactStoresOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore">put_artifact_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetArtifactStore">reset_artifact_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetRegion">reset_region</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_artifact_store` <a name="put_artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore"></a>

```python
def put_artifact_store(
  encryption_key: CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey = None,
  location: str = None,
  type: str = None
) -> None
```

###### `encryption_key`<sup>Optional</sup> <a name="encryption_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore.parameter.encryptionKey"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey">CodepipelinePipelineArtifactStoresArtifactStoreEncryptionKey</a>

Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#encryption_key | CodepipelinePipeline#encryption_key}

---

###### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore.parameter.location"></a>

- *Type:* str

The S3 bucket used for storing the artifacts for a pipeline.

You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#location | CodepipelinePipeline#location}

---

###### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.putArtifactStore.parameter.type"></a>

- *Type:* str

The type of the artifact store, such as S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#type | CodepipelinePipeline#type}

---

##### `reset_artifact_store` <a name="reset_artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetArtifactStore"></a>

```python
def reset_artifact_store() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.resetRegion"></a>

```python
def reset_region() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore">artifact_store</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput">artifact_store_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `artifact_store`<sup>Required</sup> <a name="artifact_store" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStore"></a>

```python
artifact_store: CodepipelinePipelineArtifactStoreOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoreOutputReference">CodepipelinePipelineArtifactStoreOutputReference</a>

---

##### `artifact_store_input`<sup>Optional</sup> <a name="artifact_store_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.artifactStoreInput"></a>

```python
artifact_store_input: IResolvable | CodepipelinePipelineArtifactStoresArtifactStore
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresArtifactStore">CodepipelinePipelineArtifactStoresArtifactStore</a>

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStoresOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineArtifactStores
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineArtifactStores">CodepipelinePipelineArtifactStores</a>

---


### CodepipelinePipelineDisableInboundStageTransitionsList <a name="CodepipelinePipelineDisableInboundStageTransitionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineDisableInboundStageTransitionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineDisableInboundStageTransitions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>]

---


### CodepipelinePipelineDisableInboundStageTransitionsOutputReference <a name="CodepipelinePipelineDisableInboundStageTransitionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetReason">reset_reason</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetStageName">reset_stage_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_reason` <a name="reset_reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetReason"></a>

```python
def reset_reason() -> None
```

##### `reset_stage_name` <a name="reset_stage_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.resetStageName"></a>

```python
def reset_stage_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput">reason_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput">stage_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason">reason</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName">stage_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `reason_input`<sup>Optional</sup> <a name="reason_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reasonInput"></a>

```python
reason_input: str
```

- *Type:* str

---

##### `stage_name_input`<sup>Optional</sup> <a name="stage_name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageNameInput"></a>

```python
stage_name_input: str
```

- *Type:* str

---

##### `reason`<sup>Required</sup> <a name="reason" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.reason"></a>

```python
reason: str
```

- *Type:* str

---

##### `stage_name`<sup>Required</sup> <a name="stage_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.stageName"></a>

```python
stage_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitionsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineDisableInboundStageTransitions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineDisableInboundStageTransitions">CodepipelinePipelineDisableInboundStageTransitions</a>

---


### CodepipelinePipelineStagesActionsActionTypeIdOutputReference <a name="CodepipelinePipelineStagesActionsActionTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput">category_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput">owner_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput">provider_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput">version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category">category</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner">owner</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider">provider</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version">version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `category_input`<sup>Optional</sup> <a name="category_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.categoryInput"></a>

```python
category_input: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.ownerInput"></a>

```python
owner_input: str
```

- *Type:* str

---

##### `provider_input`<sup>Optional</sup> <a name="provider_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.providerInput"></a>

```python
provider_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.versionInput"></a>

```python
version_input: str
```

- *Type:* str

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.category"></a>

```python
category: str
```

- *Type:* str

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.owner"></a>

```python
owner: str
```

- *Type:* str

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.provider"></a>

```python
provider: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.version"></a>

```python
version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesActionsActionTypeId
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesList <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesActionsEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]

---


### CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference <a name="CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesActionsEnvironmentVariables
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>

---


### CodepipelinePipelineStagesActionsInputArtifactsList <a name="CodepipelinePipelineStagesActionsInputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesActionsInputArtifactsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesActionsInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]

---


### CodepipelinePipelineStagesActionsInputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsInputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesActionsInputArtifacts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>

---


### CodepipelinePipelineStagesActionsList <a name="CodepipelinePipelineStagesActionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesActionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesActions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]

---


### CodepipelinePipelineStagesActionsOutputArtifactsList <a name="CodepipelinePipelineStagesActionsOutputArtifactsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesActionsOutputArtifactsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesActionsOutputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]

---


### CodepipelinePipelineStagesActionsOutputArtifactsOutputReference <a name="CodepipelinePipelineStagesActionsOutputArtifactsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetFiles">reset_files</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_files` <a name="reset_files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetFiles"></a>

```python
def reset_files() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput">files_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files">files</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `files_input`<sup>Optional</sup> <a name="files_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.filesInput"></a>

```python
files_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `files`<sup>Required</sup> <a name="files" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.files"></a>

```python
files: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesActionsOutputArtifacts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>

---


### CodepipelinePipelineStagesActionsOutputReference <a name="CodepipelinePipelineStagesActionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId">put_action_type_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables">put_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts">put_input_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts">put_output_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetCommands">reset_commands</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetConfiguration">reset_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetEnvironmentVariables">reset_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetInputArtifacts">reset_input_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetNamespace">reset_namespace</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputArtifacts">reset_output_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputVariables">reset_output_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRegion">reset_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRoleArn">reset_role_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRunOrder">reset_run_order</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetTimeoutInMinutes">reset_timeout_in_minutes</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_action_type_id` <a name="put_action_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId"></a>

```python
def put_action_type_id(
  category: str,
  owner: str,
  provider: str,
  version: str
) -> None
```

###### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.category"></a>

- *Type:* str

A category defines what kind of action can be taken in the stage, and constrains the provider type for the action.

Valid categories are limited to one of the values below.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

###### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.owner"></a>

- *Type:* str

The creator of the action being called.

There are three valid values for the Owner field in the action category section within your pipeline structure: AWS, ThirdParty, and Custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

###### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.provider"></a>

- *Type:* str

The provider of the service being called by the action.

Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as CodeDeploy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

###### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putActionTypeId.parameter.version"></a>

- *Type:* str

A string that describes the action version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

##### `put_environment_variables` <a name="put_environment_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables"></a>

```python
def put_environment_variables(
  value: IResolvable | typing.List[CodepipelinePipelineStagesActionsEnvironmentVariables]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]

---

##### `put_input_artifacts` <a name="put_input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts"></a>

```python
def put_input_artifacts(
  value: IResolvable | typing.List[CodepipelinePipelineStagesActionsInputArtifacts]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]

---

##### `put_output_artifacts` <a name="put_output_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts"></a>

```python
def put_output_artifacts(
  value: IResolvable | typing.List[CodepipelinePipelineStagesActionsOutputArtifacts]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.putOutputArtifacts.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]

---

##### `reset_commands` <a name="reset_commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetCommands"></a>

```python
def reset_commands() -> None
```

##### `reset_configuration` <a name="reset_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetConfiguration"></a>

```python
def reset_configuration() -> None
```

##### `reset_environment_variables` <a name="reset_environment_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetEnvironmentVariables"></a>

```python
def reset_environment_variables() -> None
```

##### `reset_input_artifacts` <a name="reset_input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetInputArtifacts"></a>

```python
def reset_input_artifacts() -> None
```

##### `reset_namespace` <a name="reset_namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetNamespace"></a>

```python
def reset_namespace() -> None
```

##### `reset_output_artifacts` <a name="reset_output_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputArtifacts"></a>

```python
def reset_output_artifacts() -> None
```

##### `reset_output_variables` <a name="reset_output_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetOutputVariables"></a>

```python
def reset_output_variables() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRegion"></a>

```python
def reset_region() -> None
```

##### `reset_role_arn` <a name="reset_role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRoleArn"></a>

```python
def reset_role_arn() -> None
```

##### `reset_run_order` <a name="reset_run_order" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetRunOrder"></a>

```python
def reset_run_order() -> None
```

##### `reset_timeout_in_minutes` <a name="reset_timeout_in_minutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.resetTimeoutInMinutes"></a>

```python
def reset_timeout_in_minutes() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId">action_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts">input_artifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts">output_artifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput">action_type_id_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput">commands_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput">configuration_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput">environment_variables_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput">input_artifacts_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput">namespace_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput">output_artifacts_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput">output_variables_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput">role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput">run_order_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput">timeout_in_minutes_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands">commands</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration">configuration</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace">namespace</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables">output_variables</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder">run_order</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes">timeout_in_minutes</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `action_type_id`<sup>Required</sup> <a name="action_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeId"></a>

```python
action_type_id: CodepipelinePipelineStagesActionsActionTypeIdOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeIdOutputReference">CodepipelinePipelineStagesActionsActionTypeIdOutputReference</a>

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariables"></a>

```python
environment_variables: CodepipelinePipelineStagesActionsEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariablesList">CodepipelinePipelineStagesActionsEnvironmentVariablesList</a>

---

##### `input_artifacts`<sup>Required</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifacts"></a>

```python
input_artifacts: CodepipelinePipelineStagesActionsInputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `output_artifacts`<sup>Required</sup> <a name="output_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifacts"></a>

```python
output_artifacts: CodepipelinePipelineStagesActionsOutputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifactsList">CodepipelinePipelineStagesActionsOutputArtifactsList</a>

---

##### `action_type_id_input`<sup>Optional</sup> <a name="action_type_id_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.actionTypeIdInput"></a>

```python
action_type_id_input: IResolvable | CodepipelinePipelineStagesActionsActionTypeId
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsActionTypeId">CodepipelinePipelineStagesActionsActionTypeId</a>

---

##### `commands_input`<sup>Optional</sup> <a name="commands_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commandsInput"></a>

```python
commands_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `configuration_input`<sup>Optional</sup> <a name="configuration_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configurationInput"></a>

```python
configuration_input: str
```

- *Type:* str

---

##### `environment_variables_input`<sup>Optional</sup> <a name="environment_variables_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.environmentVariablesInput"></a>

```python
environment_variables_input: IResolvable | typing.List[CodepipelinePipelineStagesActionsEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsEnvironmentVariables">CodepipelinePipelineStagesActionsEnvironmentVariables</a>]

---

##### `input_artifacts_input`<sup>Optional</sup> <a name="input_artifacts_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.inputArtifactsInput"></a>

```python
input_artifacts_input: IResolvable | typing.List[CodepipelinePipelineStagesActionsInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifacts">CodepipelinePipelineStagesActionsInputArtifacts</a>]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `namespace_input`<sup>Optional</sup> <a name="namespace_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespaceInput"></a>

```python
namespace_input: str
```

- *Type:* str

---

##### `output_artifacts_input`<sup>Optional</sup> <a name="output_artifacts_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputArtifactsInput"></a>

```python
output_artifacts_input: IResolvable | typing.List[CodepipelinePipelineStagesActionsOutputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputArtifacts">CodepipelinePipelineStagesActionsOutputArtifacts</a>]

---

##### `output_variables_input`<sup>Optional</sup> <a name="output_variables_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariablesInput"></a>

```python
output_variables_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `role_arn_input`<sup>Optional</sup> <a name="role_arn_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArnInput"></a>

```python
role_arn_input: str
```

- *Type:* str

---

##### `run_order_input`<sup>Optional</sup> <a name="run_order_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrderInput"></a>

```python
run_order_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `timeout_in_minutes_input`<sup>Optional</sup> <a name="timeout_in_minutes_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutesInput"></a>

```python
timeout_in_minutes_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `commands`<sup>Required</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `configuration`<sup>Required</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `namespace`<sup>Required</sup> <a name="namespace" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.namespace"></a>

```python
namespace: str
```

- *Type:* str

---

##### `output_variables`<sup>Required</sup> <a name="output_variables" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.outputVariables"></a>

```python
output_variables: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

##### `run_order`<sup>Required</sup> <a name="run_order" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.runOrder"></a>

```python
run_order: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `timeout_in_minutes`<sup>Required</sup> <a name="timeout_in_minutes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.timeoutInMinutes"></a>

```python
timeout_in_minutes: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesActions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>

---


### CodepipelinePipelineStagesBlockersList <a name="CodepipelinePipelineStagesBlockersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBlockersList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesBlockersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesBlockers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]

---


### CodepipelinePipelineStagesBlockersOutputReference <a name="CodepipelinePipelineStagesBlockersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetType">reset_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.resetType"></a>

```python
def reset_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesBlockers
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>

---


### CodepipelinePipelineStagesList <a name="CodepipelinePipelineStagesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStages]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>]

---


### CodepipelinePipelineStagesOnFailureConditionsList <a name="CodepipelinePipelineStagesOnFailureConditionsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesOnFailureConditionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]

---


### CodepipelinePipelineStagesOnFailureConditionsOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules">put_rules</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetResult">reset_result</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetRules">reset_rules</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_rules` <a name="put_rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules"></a>

```python
def put_rules(
  value: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRules]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.putRules.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]

---

##### `reset_result` <a name="reset_result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetResult"></a>

```python
def reset_result() -> None
```

##### `reset_rules` <a name="reset_rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.resetRules"></a>

```python
def reset_rules() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules">rules</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput">result_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput">rules_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result">result</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `rules`<sup>Required</sup> <a name="rules" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rules"></a>

```python
rules: CodepipelinePipelineStagesOnFailureConditionsRulesList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList">CodepipelinePipelineStagesOnFailureConditionsRulesList</a>

---

##### `result_input`<sup>Optional</sup> <a name="result_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.resultInput"></a>

```python
result_input: str
```

- *Type:* str

---

##### `rules_input`<sup>Optional</sup> <a name="rules_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.rulesInput"></a>

```python
rules_input: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRules]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]

---

##### `result`<sup>Required</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.result"></a>

```python
result: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnFailureConditions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>

---


### CodepipelinePipelineStagesOnFailureConditionsRulesList <a name="CodepipelinePipelineStagesOnFailureConditionsRulesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRules]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>]

---


### CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts">put_input_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId">put_rule_type_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetCommands">reset_commands</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetConfiguration">reset_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetInputArtifacts">reset_input_artifacts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRegion">reset_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRoleArn">reset_role_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRuleTypeId">reset_rule_type_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_input_artifacts` <a name="put_input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts"></a>

```python
def put_input_artifacts(
  value: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putInputArtifacts.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>]

---

##### `put_rule_type_id` <a name="put_rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId"></a>

```python
def put_rule_type_id(
  category: str = None,
  owner: str = None,
  provider: str = None,
  version: str = None
) -> None
```

###### `category`<sup>Optional</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.category"></a>

- *Type:* str

A category for the provider type for the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#category | CodepipelinePipeline#category}

---

###### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.owner"></a>

- *Type:* str

The creator of the rule being called. Only AWS is supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#owner | CodepipelinePipeline#owner}

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.provider"></a>

- *Type:* str

The provider of the service being called by the rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#provider | CodepipelinePipeline#provider}

---

###### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.putRuleTypeId.parameter.version"></a>

- *Type:* str

A string that describes the rule version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#version | CodepipelinePipeline#version}

---

##### `reset_commands` <a name="reset_commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetCommands"></a>

```python
def reset_commands() -> None
```

##### `reset_configuration` <a name="reset_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetConfiguration"></a>

```python
def reset_configuration() -> None
```

##### `reset_input_artifacts` <a name="reset_input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetInputArtifacts"></a>

```python
def reset_input_artifacts() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRegion"></a>

```python
def reset_region() -> None
```

##### `reset_role_arn` <a name="reset_role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRoleArn"></a>

```python
def reset_role_arn() -> None
```

##### `reset_rule_type_id` <a name="reset_rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.resetRuleTypeId"></a>

```python
def reset_rule_type_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts">input_artifacts</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId">rule_type_id</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput">commands_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput">configuration_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput">input_artifacts_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput">role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput">rule_type_id_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands">commands</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration">configuration</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `input_artifacts`<sup>Required</sup> <a name="input_artifacts" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifacts"></a>

```python
input_artifacts: CodepipelinePipelineStagesActionsInputArtifactsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsInputArtifactsList">CodepipelinePipelineStagesActionsInputArtifactsList</a>

---

##### `rule_type_id`<sup>Required</sup> <a name="rule_type_id" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeId"></a>

```python
rule_type_id: CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference</a>

---

##### `commands_input`<sup>Optional</sup> <a name="commands_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commandsInput"></a>

```python
commands_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `configuration_input`<sup>Optional</sup> <a name="configuration_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configurationInput"></a>

```python
configuration_input: str
```

- *Type:* str

---

##### `input_artifacts_input`<sup>Optional</sup> <a name="input_artifacts_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.inputArtifactsInput"></a>

```python
input_artifacts_input: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts">CodepipelinePipelineStagesOnFailureConditionsRulesInputArtifacts</a>]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `role_arn_input`<sup>Optional</sup> <a name="role_arn_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArnInput"></a>

```python
role_arn_input: str
```

- *Type:* str

---

##### `rule_type_id_input`<sup>Optional</sup> <a name="rule_type_id_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.ruleTypeIdInput"></a>

```python
rule_type_id_input: IResolvable | CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---

##### `commands`<sup>Required</sup> <a name="commands" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.commands"></a>

```python
commands: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `configuration`<sup>Required</sup> <a name="configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.configuration"></a>

```python
configuration: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnFailureConditionsRules
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRules">CodepipelinePipelineStagesOnFailureConditionsRules</a>

---


### CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference <a name="CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetCategory">reset_category</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetOwner">reset_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetProvider">reset_provider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetVersion">reset_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_category` <a name="reset_category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetCategory"></a>

```python
def reset_category() -> None
```

##### `reset_owner` <a name="reset_owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetOwner"></a>

```python
def reset_owner() -> None
```

##### `reset_provider` <a name="reset_provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetProvider"></a>

```python
def reset_provider() -> None
```

##### `reset_version` <a name="reset_version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.resetVersion"></a>

```python
def reset_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput">category_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput">owner_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput">provider_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput">version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category">category</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner">owner</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider">provider</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version">version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `category_input`<sup>Optional</sup> <a name="category_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.categoryInput"></a>

```python
category_input: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.ownerInput"></a>

```python
owner_input: str
```

- *Type:* str

---

##### `provider_input`<sup>Optional</sup> <a name="provider_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.providerInput"></a>

```python
provider_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.versionInput"></a>

```python
version_input: str
```

- *Type:* str

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.category"></a>

```python
category: str
```

- *Type:* str

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.owner"></a>

```python
owner: str
```

- *Type:* str

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.provider"></a>

```python
provider: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.version"></a>

```python
version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeIdOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId">CodepipelinePipelineStagesOnFailureConditionsRulesRuleTypeId</a>

---


### CodepipelinePipelineStagesOnFailureOutputReference <a name="CodepipelinePipelineStagesOnFailureOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions">put_conditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration">put_retry_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetConditions">reset_conditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetResult">reset_result</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetRetryConfiguration">reset_retry_configuration</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_conditions` <a name="put_conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions"></a>

```python
def put_conditions(
  value: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putConditions.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]

---

##### `put_retry_configuration` <a name="put_retry_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration"></a>

```python
def put_retry_configuration(
  retry_mode: str = None
) -> None
```

###### `retry_mode`<sup>Optional</sup> <a name="retry_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.putRetryConfiguration.parameter.retryMode"></a>

- *Type:* str

The specified retry mode type for the given stage.

FAILED_ACTIONS will retry only the failed actions. ALL_ACTIONS will retry both failed and successful

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_mode | CodepipelinePipeline#retry_mode}

---

##### `reset_conditions` <a name="reset_conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetConditions"></a>

```python
def reset_conditions() -> None
```

##### `reset_result` <a name="reset_result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetResult"></a>

```python
def reset_result() -> None
```

##### `reset_retry_configuration` <a name="reset_retry_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.resetRetryConfiguration"></a>

```python
def reset_retry_configuration() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions">conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration">retry_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput">conditions_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput">result_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput">retry_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result">result</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `conditions`<sup>Required</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditions"></a>

```python
conditions: CodepipelinePipelineStagesOnFailureConditionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `retry_configuration`<sup>Required</sup> <a name="retry_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfiguration"></a>

```python
retry_configuration: CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference">CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference</a>

---

##### `conditions_input`<sup>Optional</sup> <a name="conditions_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.conditionsInput"></a>

```python
conditions_input: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]

---

##### `result_input`<sup>Optional</sup> <a name="result_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.resultInput"></a>

```python
result_input: str
```

- *Type:* str

---

##### `retry_configuration_input`<sup>Optional</sup> <a name="retry_configuration_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.retryConfigurationInput"></a>

```python
retry_configuration_input: IResolvable | CodepipelinePipelineStagesOnFailureRetryConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---

##### `result`<sup>Required</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.result"></a>

```python
result: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnFailure
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---


### CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference <a name="CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resetRetryMode">reset_retry_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_retry_mode` <a name="reset_retry_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.resetRetryMode"></a>

```python
def reset_retry_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput">retry_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode">retry_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `retry_mode_input`<sup>Optional</sup> <a name="retry_mode_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryModeInput"></a>

```python
retry_mode_input: str
```

- *Type:* str

---

##### `retry_mode`<sup>Required</sup> <a name="retry_mode" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.retryMode"></a>

```python
retry_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnFailureRetryConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

---


### CodepipelinePipelineStagesOnSuccessOutputReference <a name="CodepipelinePipelineStagesOnSuccessOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions">put_conditions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resetConditions">reset_conditions</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_conditions` <a name="put_conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions"></a>

```python
def put_conditions(
  value: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditions]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.putConditions.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]

---

##### `reset_conditions` <a name="reset_conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.resetConditions"></a>

```python
def reset_conditions() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions">conditions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput">conditions_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `conditions`<sup>Required</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditions"></a>

```python
conditions: CodepipelinePipelineStagesOnFailureConditionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditionsList">CodepipelinePipelineStagesOnFailureConditionsList</a>

---

##### `conditions_input`<sup>Optional</sup> <a name="conditions_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.conditionsInput"></a>

```python
conditions_input: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStagesOnSuccess
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---


### CodepipelinePipelineStagesOutputReference <a name="CodepipelinePipelineStagesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineStagesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions">put_actions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry">put_before_entry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers">put_blockers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure">put_on_failure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess">put_on_success</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBeforeEntry">reset_before_entry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBlockers">reset_blockers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnFailure">reset_on_failure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnSuccess">reset_on_success</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_actions` <a name="put_actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions"></a>

```python
def put_actions(
  value: IResolvable | typing.List[CodepipelinePipelineStagesActions]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putActions.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]

---

##### `put_before_entry` <a name="put_before_entry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry"></a>

```python
def put_before_entry(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesBeforeEntryConditions] = None
) -> None
```

###### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBeforeEntry.parameter.conditions"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntryConditions">CodepipelinePipelineStagesBeforeEntryConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

##### `put_blockers` <a name="put_blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers"></a>

```python
def put_blockers(
  value: IResolvable | typing.List[CodepipelinePipelineStagesBlockers]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putBlockers.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]

---

##### `put_on_failure` <a name="put_on_failure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure"></a>

```python
def put_on_failure(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnFailureConditions] = None,
  result: str = None,
  retry_configuration: CodepipelinePipelineStagesOnFailureRetryConfiguration = None
) -> None
```

###### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure.parameter.conditions"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureConditions">CodepipelinePipelineStagesOnFailureConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

###### `result`<sup>Optional</sup> <a name="result" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure.parameter.result"></a>

- *Type:* str

The specified result for when the failure conditions are met, such as rolling back the stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#result | CodepipelinePipeline#result}

---

###### `retry_configuration`<sup>Optional</sup> <a name="retry_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnFailure.parameter.retryConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureRetryConfiguration">CodepipelinePipelineStagesOnFailureRetryConfiguration</a>

The configuration that specifies the retry configuration for a stage.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#retry_configuration | CodepipelinePipeline#retry_configuration}

---

##### `put_on_success` <a name="put_on_success" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess"></a>

```python
def put_on_success(
  conditions: IResolvable | typing.List[CodepipelinePipelineStagesOnSuccessConditions] = None
) -> None
```

###### `conditions`<sup>Optional</sup> <a name="conditions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.putOnSuccess.parameter.conditions"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessConditions">CodepipelinePipelineStagesOnSuccessConditions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#conditions | CodepipelinePipeline#conditions}.

---

##### `reset_before_entry` <a name="reset_before_entry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBeforeEntry"></a>

```python
def reset_before_entry() -> None
```

##### `reset_blockers` <a name="reset_blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetBlockers"></a>

```python
def reset_blockers() -> None
```

##### `reset_on_failure` <a name="reset_on_failure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnFailure"></a>

```python
def reset_on_failure() -> None
```

##### `reset_on_success` <a name="reset_on_success" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.resetOnSuccess"></a>

```python
def reset_on_success() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions">actions</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry">before_entry</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers">blockers</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure">on_failure</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess">on_success</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput">actions_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput">before_entry_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput">blockers_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput">on_failure_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput">on_success_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `actions`<sup>Required</sup> <a name="actions" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actions"></a>

```python
actions: CodepipelinePipelineStagesActionsList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActionsList">CodepipelinePipelineStagesActionsList</a>

---

##### `before_entry`<sup>Required</sup> <a name="before_entry" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntry"></a>

```python
before_entry: CodepipelinePipelineStagesOnSuccessOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `blockers`<sup>Required</sup> <a name="blockers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockers"></a>

```python
blockers: CodepipelinePipelineStagesBlockersList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockersList">CodepipelinePipelineStagesBlockersList</a>

---

##### `on_failure`<sup>Required</sup> <a name="on_failure" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailure"></a>

```python
on_failure: CodepipelinePipelineStagesOnFailureOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailureOutputReference">CodepipelinePipelineStagesOnFailureOutputReference</a>

---

##### `on_success`<sup>Required</sup> <a name="on_success" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccess"></a>

```python
on_success: CodepipelinePipelineStagesOnSuccessOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccessOutputReference">CodepipelinePipelineStagesOnSuccessOutputReference</a>

---

##### `actions_input`<sup>Optional</sup> <a name="actions_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.actionsInput"></a>

```python
actions_input: IResolvable | typing.List[CodepipelinePipelineStagesActions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesActions">CodepipelinePipelineStagesActions</a>]

---

##### `before_entry_input`<sup>Optional</sup> <a name="before_entry_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.beforeEntryInput"></a>

```python
before_entry_input: IResolvable | CodepipelinePipelineStagesBeforeEntry
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBeforeEntry">CodepipelinePipelineStagesBeforeEntry</a>

---

##### `blockers_input`<sup>Optional</sup> <a name="blockers_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.blockersInput"></a>

```python
blockers_input: IResolvable | typing.List[CodepipelinePipelineStagesBlockers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesBlockers">CodepipelinePipelineStagesBlockers</a>]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `on_failure_input`<sup>Optional</sup> <a name="on_failure_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onFailureInput"></a>

```python
on_failure_input: IResolvable | CodepipelinePipelineStagesOnFailure
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnFailure">CodepipelinePipelineStagesOnFailure</a>

---

##### `on_success_input`<sup>Optional</sup> <a name="on_success_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.onSuccessInput"></a>

```python
on_success_input: IResolvable | CodepipelinePipelineStagesOnSuccess
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOnSuccess">CodepipelinePipelineStagesOnSuccess</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStagesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineStages
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineStages">CodepipelinePipelineStages</a>

---


### CodepipelinePipelineTagsList <a name="CodepipelinePipelineTagsList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>]

---


### CodepipelinePipelineTagsOutputReference <a name="CodepipelinePipelineTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTags">CodepipelinePipelineTags</a>

---


### CodepipelinePipelineTriggersGitConfigurationOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest">put_pull_request</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush">put_push</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPullRequest">reset_pull_request</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPush">reset_push</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetSourceActionName">reset_source_action_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_pull_request` <a name="put_pull_request" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest"></a>

```python
def put_pull_request(
  value: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPullRequest.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]

---

##### `put_push` <a name="put_push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush"></a>

```python
def put_push(
  value: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.putPush.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]

---

##### `reset_pull_request` <a name="reset_pull_request" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPullRequest"></a>

```python
def reset_pull_request() -> None
```

##### `reset_push` <a name="reset_push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetPush"></a>

```python
def reset_push() -> None
```

##### `reset_source_action_name` <a name="reset_source_action_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.resetSourceActionName"></a>

```python
def reset_source_action_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest">pull_request</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push">push</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput">pull_request_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput">push_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput">source_action_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName">source_action_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `pull_request`<sup>Required</sup> <a name="pull_request" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequest"></a>

```python
pull_request: CodepipelinePipelineTriggersGitConfigurationPullRequestList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList">CodepipelinePipelineTriggersGitConfigurationPullRequestList</a>

---

##### `push`<sup>Required</sup> <a name="push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.push"></a>

```python
push: CodepipelinePipelineTriggersGitConfigurationPushList
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList">CodepipelinePipelineTriggersGitConfigurationPushList</a>

---

##### `pull_request_input`<sup>Optional</sup> <a name="pull_request_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pullRequestInput"></a>

```python
pull_request_input: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]

---

##### `push_input`<sup>Optional</sup> <a name="push_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.pushInput"></a>

```python
push_input: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]

---

##### `source_action_name_input`<sup>Optional</sup> <a name="source_action_name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionNameInput"></a>

```python
source_action_name_input: str
```

- *Type:* str

---

##### `source_action_name`<sup>Required</sup> <a name="source_action_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.sourceActionName"></a>

```python
source_action_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTriggersGitConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestList <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]

---


### CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches">put_branches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths">put_file_paths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetBranches">reset_branches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetEvents">reset_events</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetFilePaths">reset_file_paths</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_branches` <a name="put_branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches"></a>

```python
def put_branches(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
) -> None
```

###### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches.parameter.excludes"></a>

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

###### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putBranches.parameter.includes"></a>

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

##### `put_file_paths` <a name="put_file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths"></a>

```python
def put_file_paths(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
) -> None
```

###### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths.parameter.excludes"></a>

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

###### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.putFilePaths.parameter.includes"></a>

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

##### `reset_branches` <a name="reset_branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetBranches"></a>

```python
def reset_branches() -> None
```

##### `reset_events` <a name="reset_events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetEvents"></a>

```python
def reset_events() -> None
```

##### `reset_file_paths` <a name="reset_file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.resetFilePaths"></a>

```python
def reset_file_paths() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches">branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths">file_paths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput">branches_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput">events_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput">file_paths_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events">events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branches`<sup>Required</sup> <a name="branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branches"></a>

```python
branches: CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `file_paths`<sup>Required</sup> <a name="file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePaths"></a>

```python
file_paths: CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `branches_input`<sup>Optional</sup> <a name="branches_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.branchesInput"></a>

```python
branches_input: IResolvable | CodepipelinePipelineTriggersGitConfigurationPullRequestBranches
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestBranches">CodepipelinePipelineTriggersGitConfigurationPullRequestBranches</a>

---

##### `events_input`<sup>Optional</sup> <a name="events_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.eventsInput"></a>

```python
events_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `file_paths_input`<sup>Optional</sup> <a name="file_paths_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.filePathsInput"></a>

```python
file_paths_input: IResolvable | CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths">CodepipelinePipelineTriggersGitConfigurationPullRequestFilePaths</a>

---

##### `events`<sup>Required</sup> <a name="events" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.events"></a>

```python
events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequestOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTriggersGitConfigurationPullRequest
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>

---


### CodepipelinePipelineTriggersGitConfigurationPushList <a name="CodepipelinePipelineTriggersGitConfigurationPushList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineTriggersGitConfigurationPushOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]

---


### CodepipelinePipelineTriggersGitConfigurationPushOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches">put_branches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths">put_file_paths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetBranches">reset_branches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetFilePaths">reset_file_paths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_branches` <a name="put_branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches"></a>

```python
def put_branches(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
) -> None
```

###### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches.parameter.excludes"></a>

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

###### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putBranches.parameter.includes"></a>

- *Type:* typing.List[str]

The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

##### `put_file_paths` <a name="put_file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths"></a>

```python
def put_file_paths(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
) -> None
```

###### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths.parameter.excludes"></a>

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

###### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putFilePaths.parameter.includes"></a>

- *Type:* typing.List[str]

The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags"></a>

```python
def put_tags(
  excludes: typing.List[str] = None,
  includes: typing.List[str] = None
) -> None
```

###### `excludes`<sup>Optional</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags.parameter.excludes"></a>

- *Type:* typing.List[str]

The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#excludes | CodepipelinePipeline#excludes}

---

###### `includes`<sup>Optional</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.putTags.parameter.includes"></a>

- *Type:* typing.List[str]

The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#includes | CodepipelinePipeline#includes}

---

##### `reset_branches` <a name="reset_branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetBranches"></a>

```python
def reset_branches() -> None
```

##### `reset_file_paths` <a name="reset_file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetFilePaths"></a>

```python
def reset_file_paths() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches">branches</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths">file_paths</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput">branches_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput">file_paths_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branches`<sup>Required</sup> <a name="branches" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branches"></a>

```python
branches: CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `file_paths`<sup>Required</sup> <a name="file_paths" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePaths"></a>

```python
file_paths: CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tags"></a>

```python
tags: CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference">CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference</a>

---

##### `branches_input`<sup>Optional</sup> <a name="branches_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.branchesInput"></a>

```python
branches_input: IResolvable | CodepipelinePipelineTriggersGitConfigurationPushBranches
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushBranches">CodepipelinePipelineTriggersGitConfigurationPushBranches</a>

---

##### `file_paths_input`<sup>Optional</sup> <a name="file_paths_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.filePathsInput"></a>

```python
file_paths_input: IResolvable | CodepipelinePipelineTriggersGitConfigurationPushFilePaths
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushFilePaths">CodepipelinePipelineTriggersGitConfigurationPushFilePaths</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.tagsInput"></a>

```python
tags_input: IResolvable | CodepipelinePipelineTriggersGitConfigurationPushTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTriggersGitConfigurationPush
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>

---


### CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference <a name="CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetExcludes">reset_excludes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetIncludes">reset_includes</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_excludes` <a name="reset_excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetExcludes"></a>

```python
def reset_excludes() -> None
```

##### `reset_includes` <a name="reset_includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.resetIncludes"></a>

```python
def reset_includes() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput">excludes_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput">includes_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes">excludes</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes">includes</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `excludes_input`<sup>Optional</sup> <a name="excludes_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludesInput"></a>

```python
excludes_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `includes_input`<sup>Optional</sup> <a name="includes_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includesInput"></a>

```python
includes_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `excludes`<sup>Required</sup> <a name="excludes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.excludes"></a>

```python
excludes: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `includes`<sup>Required</sup> <a name="includes" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.includes"></a>

```python
includes: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTriggersGitConfigurationPushTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPushTags">CodepipelinePipelineTriggersGitConfigurationPushTags</a>

---


### CodepipelinePipelineTriggersList <a name="CodepipelinePipelineTriggersList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineTriggersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineTriggers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>]

---


### CodepipelinePipelineTriggersOutputReference <a name="CodepipelinePipelineTriggersOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineTriggersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration">put_git_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetGitConfiguration">reset_git_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetProviderType">reset_provider_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_git_configuration` <a name="put_git_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration"></a>

```python
def put_git_configuration(
  pull_request: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPullRequest] = None,
  push: IResolvable | typing.List[CodepipelinePipelineTriggersGitConfigurationPush] = None,
  source_action_name: str = None
) -> None
```

###### `pull_request`<sup>Optional</sup> <a name="pull_request" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration.parameter.pullRequest"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPullRequest">CodepipelinePipelineTriggersGitConfigurationPullRequest</a>]

The field where the repository event that will start the pipeline is specified as pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#pull_request | CodepipelinePipeline#pull_request}

---

###### `push`<sup>Optional</sup> <a name="push" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration.parameter.push"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationPush">CodepipelinePipelineTriggersGitConfigurationPush</a>]

The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#push | CodepipelinePipeline#push}

---

###### `source_action_name`<sup>Optional</sup> <a name="source_action_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.putGitConfiguration.parameter.sourceActionName"></a>

- *Type:* str

The name of the pipeline source action where the trigger configuration, such as Git tags, is specified.

The trigger configuration will start the pipeline upon the specified change only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/codepipeline_pipeline#source_action_name | CodepipelinePipeline#source_action_name}

---

##### `reset_git_configuration` <a name="reset_git_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetGitConfiguration"></a>

```python
def reset_git_configuration() -> None
```

##### `reset_provider_type` <a name="reset_provider_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.resetProviderType"></a>

```python
def reset_provider_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration">git_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput">git_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput">provider_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType">provider_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_configuration`<sup>Required</sup> <a name="git_configuration" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfiguration"></a>

```python
git_configuration: CodepipelinePipelineTriggersGitConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfigurationOutputReference">CodepipelinePipelineTriggersGitConfigurationOutputReference</a>

---

##### `git_configuration_input`<sup>Optional</sup> <a name="git_configuration_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.gitConfigurationInput"></a>

```python
git_configuration_input: IResolvable | CodepipelinePipelineTriggersGitConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersGitConfiguration">CodepipelinePipelineTriggersGitConfiguration</a>

---

##### `provider_type_input`<sup>Optional</sup> <a name="provider_type_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerTypeInput"></a>

```python
provider_type_input: str
```

- *Type:* str

---

##### `provider_type`<sup>Required</sup> <a name="provider_type" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.providerType"></a>

```python
provider_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggersOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineTriggers
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineTriggers">CodepipelinePipelineTriggers</a>

---


### CodepipelinePipelineVariablesList <a name="CodepipelinePipelineVariablesList" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CodepipelinePipelineVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CodepipelinePipelineVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>]

---


### CodepipelinePipelineVariablesOutputReference <a name="CodepipelinePipelineVariablesOutputReference" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import codepipeline_pipeline

codepipelinePipeline.CodepipelinePipelineVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDefaultValue">reset_default_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_default_value` <a name="reset_default_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDefaultValue"></a>

```python
def reset_default_value() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput">default_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue">default_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `default_value_input`<sup>Optional</sup> <a name="default_value_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValueInput"></a>

```python
default_value_input: str
```

- *Type:* str

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `default_value`<sup>Required</sup> <a name="default_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.defaultValue"></a>

```python
default_value: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariablesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CodepipelinePipelineVariables
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.codepipelinePipeline.CodepipelinePipelineVariables">CodepipelinePipelineVariables</a>

---



