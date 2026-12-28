# `directconnectResiliencyGroup` Submodule <a name="`directconnectResiliencyGroup` Submodule" id="@cdktn/provider-awscc.directconnectResiliencyGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DirectconnectResiliencyGroup <a name="DirectconnectResiliencyGroup" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group | awscc_directconnect_resiliency_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroup(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  resiliency_group_name: str,
  connection_arns: typing.List[str] = None,
  intended_resiliency_model: str = None,
  tags: IResolvable | typing.List[DirectconnectResiliencyGroupTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.resiliencyGroupName">resiliency_group_name</a></code> | <code>str</code> | The name of the resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.connectionArns">connection_arns</a></code> | <code>typing.List[str]</code> | The ARNs of the connections that are members of the resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.intendedResiliencyModel">intended_resiliency_model</a></code> | <code>str</code> | The resiliency model that the resiliency group is intended to meet. Required when creating a resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]</code> | The tags associated with the resiliency group. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `resiliency_group_name`<sup>Required</sup> <a name="resiliency_group_name" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.resiliencyGroupName"></a>

- *Type:* str

The name of the resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#resiliency_group_name | DirectconnectResiliencyGroup#resiliency_group_name}

---

##### `connection_arns`<sup>Optional</sup> <a name="connection_arns" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.connectionArns"></a>

- *Type:* typing.List[str]

The ARNs of the connections that are members of the resiliency group.

When specified, this is the complete, authoritative membership list: on update, connections not present are disassociated, and an explicit empty list removes all members. Omit the property to leave the existing membership unmanaged (unchanged on update). On create, an omitted or empty list means no connections are associated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#connection_arns | DirectconnectResiliencyGroup#connection_arns}

---

##### `intended_resiliency_model`<sup>Optional</sup> <a name="intended_resiliency_model" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.intendedResiliencyModel"></a>

- *Type:* str

The resiliency model that the resiliency group is intended to meet. Required when creating a resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#intended_resiliency_model | DirectconnectResiliencyGroup#intended_resiliency_model}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]

The tags associated with the resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#tags | DirectconnectResiliencyGroup#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetConnectionArns">reset_connection_arns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetIntendedResiliencyModel">reset_intended_resiliency_model</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[DirectconnectResiliencyGroupTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]

---

##### `reset_connection_arns` <a name="reset_connection_arns" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetConnectionArns"></a>

```python
def reset_connection_arns() -> None
```

##### `reset_intended_resiliency_model` <a name="reset_intended_resiliency_model" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetIntendedResiliencyModel"></a>

```python
def reset_intended_resiliency_model() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DirectconnectResiliencyGroup resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isConstruct"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroup.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformElement"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroup.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformResource"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroup.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroup.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DirectconnectResiliencyGroup resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DirectconnectResiliencyGroup to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DirectconnectResiliencyGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DirectconnectResiliencyGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupArn">resiliency_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupId">resiliency_group_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList">DirectconnectResiliencyGroupTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connectionArnsInput">connection_arns_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.intendedResiliencyModelInput">intended_resiliency_model_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupNameInput">resiliency_group_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connectionArns">connection_arns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.intendedResiliencyModel">intended_resiliency_model</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupName">resiliency_group_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `resiliency_group_arn`<sup>Required</sup> <a name="resiliency_group_arn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupArn"></a>

```python
resiliency_group_arn: str
```

- *Type:* str

---

##### `resiliency_group_id`<sup>Required</sup> <a name="resiliency_group_id" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupId"></a>

```python
resiliency_group_id: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tags"></a>

```python
tags: DirectconnectResiliencyGroupTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList">DirectconnectResiliencyGroupTagsList</a>

---

##### `connection_arns_input`<sup>Optional</sup> <a name="connection_arns_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connectionArnsInput"></a>

```python
connection_arns_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `intended_resiliency_model_input`<sup>Optional</sup> <a name="intended_resiliency_model_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.intendedResiliencyModelInput"></a>

```python
intended_resiliency_model_input: str
```

- *Type:* str

---

##### `resiliency_group_name_input`<sup>Optional</sup> <a name="resiliency_group_name_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupNameInput"></a>

```python
resiliency_group_name_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[DirectconnectResiliencyGroupTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]

---

##### `connection_arns`<sup>Required</sup> <a name="connection_arns" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.connectionArns"></a>

```python
connection_arns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `intended_resiliency_model`<sup>Required</sup> <a name="intended_resiliency_model" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.intendedResiliencyModel"></a>

```python
intended_resiliency_model: str
```

- *Type:* str

---

##### `resiliency_group_name`<sup>Required</sup> <a name="resiliency_group_name" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.resiliencyGroupName"></a>

```python
resiliency_group_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroup.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DirectconnectResiliencyGroupConfig <a name="DirectconnectResiliencyGroupConfig" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.Initializer"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  resiliency_group_name: str,
  connection_arns: typing.List[str] = None,
  intended_resiliency_model: str = None,
  tags: IResolvable | typing.List[DirectconnectResiliencyGroupTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.resiliencyGroupName">resiliency_group_name</a></code> | <code>str</code> | The name of the resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.connectionArns">connection_arns</a></code> | <code>typing.List[str]</code> | The ARNs of the connections that are members of the resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.intendedResiliencyModel">intended_resiliency_model</a></code> | <code>str</code> | The resiliency model that the resiliency group is intended to meet. Required when creating a resiliency group. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]</code> | The tags associated with the resiliency group. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `resiliency_group_name`<sup>Required</sup> <a name="resiliency_group_name" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.resiliencyGroupName"></a>

```python
resiliency_group_name: str
```

- *Type:* str

The name of the resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#resiliency_group_name | DirectconnectResiliencyGroup#resiliency_group_name}

---

##### `connection_arns`<sup>Optional</sup> <a name="connection_arns" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.connectionArns"></a>

```python
connection_arns: typing.List[str]
```

- *Type:* typing.List[str]

The ARNs of the connections that are members of the resiliency group.

When specified, this is the complete, authoritative membership list: on update, connections not present are disassociated, and an explicit empty list removes all members. Omit the property to leave the existing membership unmanaged (unchanged on update). On create, an omitted or empty list means no connections are associated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#connection_arns | DirectconnectResiliencyGroup#connection_arns}

---

##### `intended_resiliency_model`<sup>Optional</sup> <a name="intended_resiliency_model" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.intendedResiliencyModel"></a>

```python
intended_resiliency_model: str
```

- *Type:* str

The resiliency model that the resiliency group is intended to meet. Required when creating a resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#intended_resiliency_model | DirectconnectResiliencyGroup#intended_resiliency_model}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[DirectconnectResiliencyGroupTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]

The tags associated with the resiliency group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#tags | DirectconnectResiliencyGroup#tags}

---

### DirectconnectResiliencyGroupTags <a name="DirectconnectResiliencyGroupTags" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags.Initializer"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroupTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#key | DirectconnectResiliencyGroup#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/directconnect_resiliency_group#value | DirectconnectResiliencyGroup#value}

---

## Classes <a name="Classes" id="Classes"></a>

### DirectconnectResiliencyGroupTagsList <a name="DirectconnectResiliencyGroupTagsList" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DirectconnectResiliencyGroupTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DirectconnectResiliencyGroupTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>]

---


### DirectconnectResiliencyGroupTagsOutputReference <a name="DirectconnectResiliencyGroupTagsOutputReference" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import directconnect_resiliency_group

directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DirectconnectResiliencyGroupTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.directconnectResiliencyGroup.DirectconnectResiliencyGroupTags">DirectconnectResiliencyGroupTags</a>

---



