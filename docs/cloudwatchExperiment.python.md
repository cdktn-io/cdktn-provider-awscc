# `cloudwatchExperiment` Submodule <a name="`cloudwatchExperiment` Submodule" id="@cdktn/provider-awscc.cloudwatchExperiment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudwatchExperiment <a name="CloudwatchExperiment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment | awscc_cloudwatch_experiment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperiment(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  experiment_config: CloudwatchExperimentExperimentConfig,
  experiment_type: str,
  target: CloudwatchExperimentTarget,
  description: str = None,
  name: str = None,
  tags: IResolvable | typing.List[CloudwatchExperimentTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentConfig">experiment_config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentType">experiment_type</a></code> | <code>str</code> | The type of the experiment, which determines what its runs test the target against. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | The target that the experiment tests, including its service name, environment, and definition. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.description">description</a></code> | <code>str</code> | A description of the experiment. Up to 1,024 characters, with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the experiment, 1 to 256 characters with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `experiment_config`<sup>Required</sup> <a name="experiment_config" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config | CloudwatchExperiment#experiment_config}

---

##### `experiment_type`<sup>Required</sup> <a name="experiment_type" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentType"></a>

- *Type:* str

The type of the experiment, which determines what its runs test the target against.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type | CloudwatchExperiment#experiment_type}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.target"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

The target that the experiment tests, including its service name, environment, and definition.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target | CloudwatchExperiment#target}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.description"></a>

- *Type:* str

A description of the experiment. Up to 1,024 characters, with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description | CloudwatchExperiment#description}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.name"></a>

- *Type:* str

The name of the experiment, 1 to 256 characters with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags | CloudwatchExperiment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig">put_experiment_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget">put_target</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_experiment_config` <a name="put_experiment_config" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig"></a>

```python
def put_experiment_config(
  dataset: CloudwatchExperimentExperimentConfigDataset
) -> None
```

###### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig.parameter.dataset"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset | CloudwatchExperiment#dataset}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[CloudwatchExperimentTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]

---

##### `put_target` <a name="put_target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget"></a>

```python
def put_target(
  definition: CloudwatchExperimentTargetDefinition,
  environment: str,
  service_name: str,
  name: str = None
) -> None
```

###### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.definition"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

The kind of target and its identity. Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition | CloudwatchExperiment#definition}

---

###### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.environment"></a>

- *Type:* str

The environment the target runs in, for example beta or prod.

Copied, with ServiceName, into every case and run record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment | CloudwatchExperiment#environment}

---

###### `service_name`<sup>Required</sup> <a name="service_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.serviceName"></a>

- *Type:* str

The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name | CloudwatchExperiment#service_name}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.name"></a>

- *Type:* str

A display name for the target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `reset_description` <a name="reset_description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperiment.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperiment.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperiment.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperiment.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the CloudwatchExperiment to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing CloudwatchExperiment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CloudwatchExperiment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig">experiment_config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId">experiment_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput">experiment_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput">experiment_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput">target_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType">experiment_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `experiment_config`<sup>Required</sup> <a name="experiment_config" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig"></a>

```python
experiment_config: CloudwatchExperimentExperimentConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a>

---

##### `experiment_id`<sup>Required</sup> <a name="experiment_id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId"></a>

```python
experiment_id: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags"></a>

```python
tags: CloudwatchExperimentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a>

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target"></a>

```python
target: CloudwatchExperimentTargetOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a>

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `experiment_config_input`<sup>Optional</sup> <a name="experiment_config_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput"></a>

```python
experiment_config_input: IResolvable | CloudwatchExperimentExperimentConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---

##### `experiment_type_input`<sup>Optional</sup> <a name="experiment_type_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput"></a>

```python
experiment_type_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[CloudwatchExperimentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput"></a>

```python
target_input: IResolvable | CloudwatchExperimentTarget
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `experiment_type`<sup>Required</sup> <a name="experiment_type" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType"></a>

```python
experiment_type: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### CloudwatchExperimentConfig <a name="CloudwatchExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  experiment_config: CloudwatchExperimentExperimentConfig,
  experiment_type: str,
  target: CloudwatchExperimentTarget,
  description: str = None,
  name: str = None,
  tags: IResolvable | typing.List[CloudwatchExperimentTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig">experiment_config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType">experiment_type</a></code> | <code>str</code> | The type of the experiment, which determines what its runs test the target against. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | The target that the experiment tests, including its service name, environment, and definition. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description">description</a></code> | <code>str</code> | A description of the experiment. Up to 1,024 characters, with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name">name</a></code> | <code>str</code> | The name of the experiment, 1 to 256 characters with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `experiment_config`<sup>Required</sup> <a name="experiment_config" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig"></a>

```python
experiment_config: CloudwatchExperimentExperimentConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config | CloudwatchExperiment#experiment_config}

---

##### `experiment_type`<sup>Required</sup> <a name="experiment_type" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType"></a>

```python
experiment_type: str
```

- *Type:* str

The type of the experiment, which determines what its runs test the target against.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type | CloudwatchExperiment#experiment_type}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target"></a>

```python
target: CloudwatchExperimentTarget
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

The target that the experiment tests, including its service name, environment, and definition.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target | CloudwatchExperiment#target}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description"></a>

```python
description: str
```

- *Type:* str

A description of the experiment. Up to 1,024 characters, with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description | CloudwatchExperiment#description}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the experiment, 1 to 256 characters with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[CloudwatchExperimentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags | CloudwatchExperiment#tags}

---

### CloudwatchExperimentExperimentConfig <a name="CloudwatchExperimentExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentExperimentConfig(
  dataset: CloudwatchExperimentExperimentConfigDataset
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset">dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | Configuration for a DATASET experiment, whose runs test the target against a dataset's cases. |

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset"></a>

```python
dataset: CloudwatchExperimentExperimentConfigDataset
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset | CloudwatchExperiment#dataset}

---

### CloudwatchExperimentExperimentConfigDataset <a name="CloudwatchExperimentExperimentConfigDataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset(
  execution_role_arn: str,
  results_log_group: str,
  collect_trace_stats: bool | IResolvable = None,
  trace_log_groups: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn">execution_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that the service assumes to perform hosted runs and write run records. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup">results_log_group</a></code> | <code>str</code> | The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats">collect_trace_stats</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to collect statistics from the target's spans after each run ends. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups">trace_log_groups</a></code> | <code>typing.List[str]</code> | The log groups that contain the target's spans, if they are not in aws/spans. |

---

##### `execution_role_arn`<sup>Required</sup> <a name="execution_role_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn"></a>

```python
execution_role_arn: str
```

- *Type:* str

The ARN of the IAM role that the service assumes to perform hosted runs and write run records.

The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn | CloudwatchExperiment#execution_role_arn}

---

##### `results_log_group`<sup>Required</sup> <a name="results_log_group" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup"></a>

```python
results_log_group: str
```

- *Type:* str

The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/.

Each run writes to its own log stream in it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group | CloudwatchExperiment#results_log_group}

---

##### `collect_trace_stats`<sup>Optional</sup> <a name="collect_trace_stats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats"></a>

```python
collect_trace_stats: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to collect statistics from the target's spans after each run ends.

When true, the execution role needs telemetry query permissions, and the queries are billed to the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats | CloudwatchExperiment#collect_trace_stats}

---

##### `trace_log_groups`<sup>Optional</sup> <a name="trace_log_groups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups"></a>

```python
trace_log_groups: typing.List[str]
```

- *Type:* typing.List[str]

The log groups that contain the target's spans, if they are not in aws/spans.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups | CloudwatchExperiment#trace_log_groups}

---

### CloudwatchExperimentTags <a name="CloudwatchExperimentTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#key | CloudwatchExperiment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#value | CloudwatchExperiment#value}

---

### CloudwatchExperimentTarget <a name="CloudwatchExperimentTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTarget(
  definition: CloudwatchExperimentTargetDefinition,
  environment: str,
  service_name: str,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition">definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | The kind of target and its identity. Cannot be changed after the experiment is created. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment">environment</a></code> | <code>str</code> | The environment the target runs in, for example beta or prod. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName">service_name</a></code> | <code>str</code> | The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name">name</a></code> | <code>str</code> | A display name for the target. |

---

##### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition"></a>

```python
definition: CloudwatchExperimentTargetDefinition
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

The kind of target and its identity. Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition | CloudwatchExperiment#definition}

---

##### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment"></a>

```python
environment: str
```

- *Type:* str

The environment the target runs in, for example beta or prod.

Copied, with ServiceName, into every case and run record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment | CloudwatchExperiment#environment}

---

##### `service_name`<sup>Required</sup> <a name="service_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName"></a>

```python
service_name: str
```

- *Type:* str

The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name | CloudwatchExperiment#service_name}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name"></a>

```python
name: str
```

- *Type:* str

A display name for the target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

### CloudwatchExperimentTargetDefinition <a name="CloudwatchExperimentTargetDefinition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinition(
  agent_core_runtime: CloudwatchExperimentTargetDefinitionAgentCoreRuntime = None,
  custom: str = None,
  https_endpoint: CloudwatchExperimentTargetDefinitionHttpsEndpoint = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime">agent_core_runtime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | An AgentCore Runtime target. Each run specifies one of its endpoints. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom">custom</a></code> | <code>str</code> | Any other target, such as a prompt, a model, or a script. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint">https_endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | A service target reached over HTTPS. |

---

##### `agent_core_runtime`<sup>Optional</sup> <a name="agent_core_runtime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime"></a>

```python
agent_core_runtime: CloudwatchExperimentTargetDefinitionAgentCoreRuntime
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

An AgentCore Runtime target. Each run specifies one of its endpoints.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime | CloudwatchExperiment#agent_core_runtime}

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom"></a>

```python
custom: str
```

- *Type:* str

Any other target, such as a prompt, a model, or a script.

Used by runs reported from your own code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom | CloudwatchExperiment#custom}

---

##### `https_endpoint`<sup>Optional</sup> <a name="https_endpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint"></a>

```python
https_endpoint: CloudwatchExperimentTargetDefinitionHttpsEndpoint
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

A service target reached over HTTPS.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint | CloudwatchExperiment#https_endpoint}

---

### CloudwatchExperimentTargetDefinitionAgentCoreRuntime <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime(
  runtime_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn">runtime_arn</a></code> | <code>str</code> | The ARN of the AgentCore Runtime. |

---

##### `runtime_arn`<sup>Optional</sup> <a name="runtime_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn"></a>

```python
runtime_arn: str
```

- *Type:* str

The ARN of the AgentCore Runtime.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn | CloudwatchExperiment#runtime_arn}

---

### CloudwatchExperimentTargetDefinitionHttpsEndpoint <a name="CloudwatchExperimentTargetDefinitionHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint(
  base_url: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl">base_url</a></code> | <code>str</code> | The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment. |

---

##### `base_url`<sup>Optional</sup> <a name="base_url" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl"></a>

```python
base_url: str
```

- *Type:* str

The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url | CloudwatchExperiment#base_url}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudwatchExperimentExperimentConfigDatasetOutputReference <a name="CloudwatchExperimentExperimentConfigDatasetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats">reset_collect_trace_stats</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups">reset_trace_log_groups</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_collect_trace_stats` <a name="reset_collect_trace_stats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats"></a>

```python
def reset_collect_trace_stats() -> None
```

##### `reset_trace_log_groups` <a name="reset_trace_log_groups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups"></a>

```python
def reset_trace_log_groups() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput">collect_trace_stats_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput">execution_role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput">results_log_group_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput">trace_log_groups_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats">collect_trace_stats</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn">execution_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup">results_log_group</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups">trace_log_groups</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `collect_trace_stats_input`<sup>Optional</sup> <a name="collect_trace_stats_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput"></a>

```python
collect_trace_stats_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `execution_role_arn_input`<sup>Optional</sup> <a name="execution_role_arn_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput"></a>

```python
execution_role_arn_input: str
```

- *Type:* str

---

##### `results_log_group_input`<sup>Optional</sup> <a name="results_log_group_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput"></a>

```python
results_log_group_input: str
```

- *Type:* str

---

##### `trace_log_groups_input`<sup>Optional</sup> <a name="trace_log_groups_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput"></a>

```python
trace_log_groups_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `collect_trace_stats`<sup>Required</sup> <a name="collect_trace_stats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats"></a>

```python
collect_trace_stats: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `execution_role_arn`<sup>Required</sup> <a name="execution_role_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn"></a>

```python
execution_role_arn: str
```

- *Type:* str

---

##### `results_log_group`<sup>Required</sup> <a name="results_log_group" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup"></a>

```python
results_log_group: str
```

- *Type:* str

---

##### `trace_log_groups`<sup>Required</sup> <a name="trace_log_groups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups"></a>

```python
trace_log_groups: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentExperimentConfigDataset
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---


### CloudwatchExperimentExperimentConfigOutputReference <a name="CloudwatchExperimentExperimentConfigOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset">put_dataset</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_dataset` <a name="put_dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset"></a>

```python
def put_dataset(
  execution_role_arn: str,
  results_log_group: str,
  collect_trace_stats: bool | IResolvable = None,
  trace_log_groups: typing.List[str] = None
) -> None
```

###### `execution_role_arn`<sup>Required</sup> <a name="execution_role_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.executionRoleArn"></a>

- *Type:* str

The ARN of the IAM role that the service assumes to perform hosted runs and write run records.

The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn | CloudwatchExperiment#execution_role_arn}

---

###### `results_log_group`<sup>Required</sup> <a name="results_log_group" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.resultsLogGroup"></a>

- *Type:* str

The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/.

Each run writes to its own log stream in it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group | CloudwatchExperiment#results_log_group}

---

###### `collect_trace_stats`<sup>Optional</sup> <a name="collect_trace_stats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.collectTraceStats"></a>

- *Type:* bool | cdktn.IResolvable

Whether to collect statistics from the target's spans after each run ends.

When true, the execution role needs telemetry query permissions, and the queries are billed to the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats | CloudwatchExperiment#collect_trace_stats}

---

###### `trace_log_groups`<sup>Optional</sup> <a name="trace_log_groups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.traceLogGroups"></a>

- *Type:* typing.List[str]

The log groups that contain the target's spans, if they are not in aws/spans.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups | CloudwatchExperiment#trace_log_groups}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset">dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput">dataset_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset"></a>

```python
dataset: CloudwatchExperimentExperimentConfigDatasetOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a>

---

##### `dataset_input`<sup>Optional</sup> <a name="dataset_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput"></a>

```python
dataset_input: IResolvable | CloudwatchExperimentExperimentConfigDataset
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentExperimentConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---


### CloudwatchExperimentTagsList <a name="CloudwatchExperimentTagsList" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CloudwatchExperimentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CloudwatchExperimentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>]

---


### CloudwatchExperimentTagsOutputReference <a name="CloudwatchExperimentTagsOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>

---


### CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn">reset_runtime_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_runtime_arn` <a name="reset_runtime_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn"></a>

```python
def reset_runtime_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput">runtime_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn">runtime_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `runtime_arn_input`<sup>Optional</sup> <a name="runtime_arn_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput"></a>

```python
runtime_arn_input: str
```

- *Type:* str

---

##### `runtime_arn`<sup>Required</sup> <a name="runtime_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn"></a>

```python
runtime_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentTargetDefinitionAgentCoreRuntime
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---


### CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference <a name="CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl">reset_base_url</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_base_url` <a name="reset_base_url" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl"></a>

```python
def reset_base_url() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput">base_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl">base_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `base_url_input`<sup>Optional</sup> <a name="base_url_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput"></a>

```python
base_url_input: str
```

- *Type:* str

---

##### `base_url`<sup>Required</sup> <a name="base_url" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl"></a>

```python
base_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentTargetDefinitionHttpsEndpoint
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---


### CloudwatchExperimentTargetDefinitionOutputReference <a name="CloudwatchExperimentTargetDefinitionOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime">put_agent_core_runtime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint">put_https_endpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime">reset_agent_core_runtime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom">reset_custom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint">reset_https_endpoint</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_agent_core_runtime` <a name="put_agent_core_runtime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime"></a>

```python
def put_agent_core_runtime(
  runtime_arn: str = None
) -> None
```

###### `runtime_arn`<sup>Optional</sup> <a name="runtime_arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime.parameter.runtimeArn"></a>

- *Type:* str

The ARN of the AgentCore Runtime.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn | CloudwatchExperiment#runtime_arn}

---

##### `put_https_endpoint` <a name="put_https_endpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint"></a>

```python
def put_https_endpoint(
  base_url: str = None
) -> None
```

###### `base_url`<sup>Optional</sup> <a name="base_url" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint.parameter.baseUrl"></a>

- *Type:* str

The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url | CloudwatchExperiment#base_url}

---

##### `reset_agent_core_runtime` <a name="reset_agent_core_runtime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime"></a>

```python
def reset_agent_core_runtime() -> None
```

##### `reset_custom` <a name="reset_custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom"></a>

```python
def reset_custom() -> None
```

##### `reset_https_endpoint` <a name="reset_https_endpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint"></a>

```python
def reset_https_endpoint() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime">agent_core_runtime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint">https_endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput">agent_core_runtime_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput">custom_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput">https_endpoint_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom">custom</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `agent_core_runtime`<sup>Required</sup> <a name="agent_core_runtime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime"></a>

```python
agent_core_runtime: CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a>

---

##### `https_endpoint`<sup>Required</sup> <a name="https_endpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint"></a>

```python
https_endpoint: CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a>

---

##### `agent_core_runtime_input`<sup>Optional</sup> <a name="agent_core_runtime_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput"></a>

```python
agent_core_runtime_input: IResolvable | CloudwatchExperimentTargetDefinitionAgentCoreRuntime
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---

##### `custom_input`<sup>Optional</sup> <a name="custom_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput"></a>

```python
custom_input: str
```

- *Type:* str

---

##### `https_endpoint_input`<sup>Optional</sup> <a name="https_endpoint_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput"></a>

```python
https_endpoint_input: IResolvable | CloudwatchExperimentTargetDefinitionHttpsEndpoint
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom"></a>

```python
custom: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentTargetDefinition
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---


### CloudwatchExperimentTargetOutputReference <a name="CloudwatchExperimentTargetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudwatch_experiment

cloudwatchExperiment.CloudwatchExperimentTargetOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition">put_definition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_definition` <a name="put_definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition"></a>

```python
def put_definition(
  agent_core_runtime: CloudwatchExperimentTargetDefinitionAgentCoreRuntime = None,
  custom: str = None,
  https_endpoint: CloudwatchExperimentTargetDefinitionHttpsEndpoint = None
) -> None
```

###### `agent_core_runtime`<sup>Optional</sup> <a name="agent_core_runtime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition.parameter.agentCoreRuntime"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

An AgentCore Runtime target. Each run specifies one of its endpoints.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime | CloudwatchExperiment#agent_core_runtime}

---

###### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition.parameter.custom"></a>

- *Type:* str

Any other target, such as a prompt, a model, or a script.

Used by runs reported from your own code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom | CloudwatchExperiment#custom}

---

###### `https_endpoint`<sup>Optional</sup> <a name="https_endpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition.parameter.httpsEndpoint"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

A service target reached over HTTPS.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint | CloudwatchExperiment#https_endpoint}

---

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition">definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput">definition_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput">environment_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput">service_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment">environment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName">service_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition"></a>

```python
definition: CloudwatchExperimentTargetDefinitionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a>

---

##### `definition_input`<sup>Optional</sup> <a name="definition_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput"></a>

```python
definition_input: IResolvable | CloudwatchExperimentTargetDefinition
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---

##### `environment_input`<sup>Optional</sup> <a name="environment_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput"></a>

```python
environment_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `service_name_input`<sup>Optional</sup> <a name="service_name_input" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput"></a>

```python
service_name_input: str
```

- *Type:* str

---

##### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment"></a>

```python
environment: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `service_name`<sup>Required</sup> <a name="service_name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName"></a>

```python
service_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudwatchExperimentTarget
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---



