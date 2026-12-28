# `braketSpendingLimit` Submodule <a name="`braketSpendingLimit` Submodule" id="@cdktn/provider-awscc.braketSpendingLimit"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BraketSpendingLimit <a name="BraketSpendingLimit" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit | awscc_braket_spending_limit}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimit(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  device_arn: str,
  spending_limit: str,
  tags: IResolvable | typing.List[BraketSpendingLimitTags] = None,
  time_period: BraketSpendingLimitTimePeriod = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.deviceArn">device_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) of the quantum device to apply the spending limit to. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.spendingLimit">spending_limit</a></code> | <code>str</code> | The maximum amount that can be spent on the specified device, in USD. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]</code> | The tags to apply to the spending limit. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.timePeriod">time_period</a></code> | <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a></code> | Defines a time range for spending limits, specifying when the limit is active. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `device_arn`<sup>Required</sup> <a name="device_arn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.deviceArn"></a>

- *Type:* str

The Amazon Resource Name (ARN) of the quantum device to apply the spending limit to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#device_arn | BraketSpendingLimit#device_arn}

---

##### `spending_limit`<sup>Required</sup> <a name="spending_limit" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.spendingLimit"></a>

- *Type:* str

The maximum amount that can be spent on the specified device, in USD.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#spending_limit | BraketSpendingLimit#spending_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]

The tags to apply to the spending limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#tags | BraketSpendingLimit#tags}

---

##### `time_period`<sup>Optional</sup> <a name="time_period" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.Initializer.parameter.timePeriod"></a>

- *Type:* <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a>

Defines a time range for spending limits, specifying when the limit is active.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#time_period | BraketSpendingLimit#time_period}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTimePeriod">put_time_period</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetTimePeriod">reset_time_period</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[BraketSpendingLimitTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]

---

##### `put_time_period` <a name="put_time_period" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTimePeriod"></a>

```python
def put_time_period(
  end_at: str = None,
  start_at: str = None
) -> None
```

###### `end_at`<sup>Optional</sup> <a name="end_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTimePeriod.parameter.endAt"></a>

- *Type:* str

The end date and time for the spending limit period, in ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#end_at | BraketSpendingLimit#end_at}

---

###### `start_at`<sup>Optional</sup> <a name="start_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.putTimePeriod.parameter.startAt"></a>

- *Type:* str

The start date and time for the spending limit period, in ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#start_at | BraketSpendingLimit#start_at}

---

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_time_period` <a name="reset_time_period" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.resetTimePeriod"></a>

```python
def reset_time_period() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a BraketSpendingLimit resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isConstruct"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimit.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformElement"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimit.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformResource"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimit.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimit.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a BraketSpendingLimit resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the BraketSpendingLimit to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing BraketSpendingLimit that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the BraketSpendingLimit to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.queuedSpend">queued_spend</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimitArn">spending_limit_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList">BraketSpendingLimitTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.timePeriod">time_period</a></code> | <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference">BraketSpendingLimitTimePeriodOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.totalSpend">total_spend</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.deviceArnInput">device_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimitInput">spending_limit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.timePeriodInput">time_period_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.deviceArn">device_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimit">spending_limit</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `queued_spend`<sup>Required</sup> <a name="queued_spend" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.queuedSpend"></a>

```python
queued_spend: str
```

- *Type:* str

---

##### `spending_limit_arn`<sup>Required</sup> <a name="spending_limit_arn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimitArn"></a>

```python
spending_limit_arn: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tags"></a>

```python
tags: BraketSpendingLimitTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList">BraketSpendingLimitTagsList</a>

---

##### `time_period`<sup>Required</sup> <a name="time_period" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.timePeriod"></a>

```python
time_period: BraketSpendingLimitTimePeriodOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference">BraketSpendingLimitTimePeriodOutputReference</a>

---

##### `total_spend`<sup>Required</sup> <a name="total_spend" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.totalSpend"></a>

```python
total_spend: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `device_arn_input`<sup>Optional</sup> <a name="device_arn_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.deviceArnInput"></a>

```python
device_arn_input: str
```

- *Type:* str

---

##### `spending_limit_input`<sup>Optional</sup> <a name="spending_limit_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimitInput"></a>

```python
spending_limit_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[BraketSpendingLimitTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]

---

##### `time_period_input`<sup>Optional</sup> <a name="time_period_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.timePeriodInput"></a>

```python
time_period_input: IResolvable | BraketSpendingLimitTimePeriod
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a>

---

##### `device_arn`<sup>Required</sup> <a name="device_arn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.deviceArn"></a>

```python
device_arn: str
```

- *Type:* str

---

##### `spending_limit`<sup>Required</sup> <a name="spending_limit" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.spendingLimit"></a>

```python
spending_limit: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimit.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### BraketSpendingLimitConfig <a name="BraketSpendingLimitConfig" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  device_arn: str,
  spending_limit: str,
  tags: IResolvable | typing.List[BraketSpendingLimitTags] = None,
  time_period: BraketSpendingLimitTimePeriod = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.deviceArn">device_arn</a></code> | <code>str</code> | The Amazon Resource Name (ARN) of the quantum device to apply the spending limit to. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.spendingLimit">spending_limit</a></code> | <code>str</code> | The maximum amount that can be spent on the specified device, in USD. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]</code> | The tags to apply to the spending limit. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.timePeriod">time_period</a></code> | <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a></code> | Defines a time range for spending limits, specifying when the limit is active. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `device_arn`<sup>Required</sup> <a name="device_arn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.deviceArn"></a>

```python
device_arn: str
```

- *Type:* str

The Amazon Resource Name (ARN) of the quantum device to apply the spending limit to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#device_arn | BraketSpendingLimit#device_arn}

---

##### `spending_limit`<sup>Required</sup> <a name="spending_limit" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.spendingLimit"></a>

```python
spending_limit: str
```

- *Type:* str

The maximum amount that can be spent on the specified device, in USD.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#spending_limit | BraketSpendingLimit#spending_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[BraketSpendingLimitTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]

The tags to apply to the spending limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#tags | BraketSpendingLimit#tags}

---

##### `time_period`<sup>Optional</sup> <a name="time_period" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitConfig.property.timePeriod"></a>

```python
time_period: BraketSpendingLimitTimePeriod
```

- *Type:* <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a>

Defines a time range for spending limits, specifying when the limit is active.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#time_period | BraketSpendingLimit#time_period}

---

### BraketSpendingLimitTags <a name="BraketSpendingLimitTags" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#key | BraketSpendingLimit#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#value | BraketSpendingLimit#value}

---

### BraketSpendingLimitTimePeriod <a name="BraketSpendingLimitTimePeriod" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitTimePeriod(
  end_at: str = None,
  start_at: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod.property.endAt">end_at</a></code> | <code>str</code> | The end date and time for the spending limit period, in ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod.property.startAt">start_at</a></code> | <code>str</code> | The start date and time for the spending limit period, in ISO 8601 format. |

---

##### `end_at`<sup>Optional</sup> <a name="end_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod.property.endAt"></a>

```python
end_at: str
```

- *Type:* str

The end date and time for the spending limit period, in ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#end_at | BraketSpendingLimit#end_at}

---

##### `start_at`<sup>Optional</sup> <a name="start_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod.property.startAt"></a>

```python
start_at: str
```

- *Type:* str

The start date and time for the spending limit period, in ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/braket_spending_limit#start_at | BraketSpendingLimit#start_at}

---

## Classes <a name="Classes" id="Classes"></a>

### BraketSpendingLimitTagsList <a name="BraketSpendingLimitTagsList" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BraketSpendingLimitTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BraketSpendingLimitTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>]

---


### BraketSpendingLimitTagsOutputReference <a name="BraketSpendingLimitTagsOutputReference" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BraketSpendingLimitTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTags">BraketSpendingLimitTags</a>

---


### BraketSpendingLimitTimePeriodOutputReference <a name="BraketSpendingLimitTimePeriodOutputReference" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import braket_spending_limit

braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resetEndAt">reset_end_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resetStartAt">reset_start_at</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_end_at` <a name="reset_end_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resetEndAt"></a>

```python
def reset_end_at() -> None
```

##### `reset_start_at` <a name="reset_start_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.resetStartAt"></a>

```python
def reset_start_at() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.endAtInput">end_at_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.startAtInput">start_at_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.endAt">end_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.startAt">start_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `end_at_input`<sup>Optional</sup> <a name="end_at_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.endAtInput"></a>

```python
end_at_input: str
```

- *Type:* str

---

##### `start_at_input`<sup>Optional</sup> <a name="start_at_input" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.startAtInput"></a>

```python
start_at_input: str
```

- *Type:* str

---

##### `end_at`<sup>Required</sup> <a name="end_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.endAt"></a>

```python
end_at: str
```

- *Type:* str

---

##### `start_at`<sup>Required</sup> <a name="start_at" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.startAt"></a>

```python
start_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriodOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BraketSpendingLimitTimePeriod
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.braketSpendingLimit.BraketSpendingLimitTimePeriod">BraketSpendingLimitTimePeriod</a>

---



