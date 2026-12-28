# `networkmanagerSseConnectTransitGatewayAttachment` Submodule <a name="`networkmanagerSseConnectTransitGatewayAttachment` Submodule" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachment <a name="NetworkmanagerSseConnectTransitGatewayAttachment" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment | awscc_networkmanager_sse_connect_transit_gateway_attachment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  sse_connect_id: str,
  transit_gateway_arn: str,
  tags: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.sseConnectId">sse_connect_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.transitGatewayArn">transit_gateway_arn</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `sse_connect_id`<sup>Required</sup> <a name="sse_connect_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.sseConnectId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `transit_gateway_arn`<sup>Required</sup> <a name="transit_gateway_arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.transitGatewayArn"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]

---

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a NetworkmanagerSseConnectTransitGatewayAttachment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the NetworkmanagerSseConnectTransitGatewayAttachment to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing NetworkmanagerSseConnectTransitGatewayAttachment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the NetworkmanagerSseConnectTransitGatewayAttachment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId">owner_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn">sse_connect_transit_gateway_attachment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId">sse_connect_transit_gateway_attachment_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state">state</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId">transit_gateway_attachment_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput">sse_connect_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput">transit_gateway_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId">sse_connect_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn">transit_gateway_arn</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `owner_account_id`<sup>Required</sup> <a name="owner_account_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.ownerAccountId"></a>

```python
owner_account_id: str
```

- *Type:* str

---

##### `sse_connect_transit_gateway_attachment_arn`<sup>Required</sup> <a name="sse_connect_transit_gateway_attachment_arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentArn"></a>

```python
sse_connect_transit_gateway_attachment_arn: str
```

- *Type:* str

---

##### `sse_connect_transit_gateway_attachment_id`<sup>Required</sup> <a name="sse_connect_transit_gateway_attachment_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectTransitGatewayAttachmentId"></a>

```python
sse_connect_transit_gateway_attachment_id: str
```

- *Type:* str

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.state"></a>

```python
state: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tags"></a>

```python
tags: NetworkmanagerSseConnectTransitGatewayAttachmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList">NetworkmanagerSseConnectTransitGatewayAttachmentTagsList</a>

---

##### `transit_gateway_attachment_id`<sup>Required</sup> <a name="transit_gateway_attachment_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayAttachmentId"></a>

```python
transit_gateway_attachment_id: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `sse_connect_id_input`<sup>Optional</sup> <a name="sse_connect_id_input" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectIdInput"></a>

```python
sse_connect_id_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]

---

##### `transit_gateway_arn_input`<sup>Optional</sup> <a name="transit_gateway_arn_input" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArnInput"></a>

```python
transit_gateway_arn_input: str
```

- *Type:* str

---

##### `sse_connect_id`<sup>Required</sup> <a name="sse_connect_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.sseConnectId"></a>

```python
sse_connect_id: str
```

- *Type:* str

---

##### `transit_gateway_arn`<sup>Required</sup> <a name="transit_gateway_arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.transitGatewayArn"></a>

```python
transit_gateway_arn: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachment.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentConfig <a name="NetworkmanagerSseConnectTransitGatewayAttachmentConfig" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  sse_connect_id: str,
  transit_gateway_arn: str,
  tags: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId">sse_connect_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id \| NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn">transit_gateway_arn</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn \| NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `sse_connect_id`<sup>Required</sup> <a name="sse_connect_id" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.sseConnectId"></a>

```python
sse_connect_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#sse_connect_id | NetworkmanagerSseConnectTransitGatewayAttachment#sse_connect_id}.

---

##### `transit_gateway_arn`<sup>Required</sup> <a name="transit_gateway_arn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.transitGatewayArn"></a>

```python
transit_gateway_arn: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#transit_gateway_arn | NetworkmanagerSseConnectTransitGatewayAttachment#transit_gateway_arn}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#tags | NetworkmanagerSseConnectTransitGatewayAttachment#tags}

---

### NetworkmanagerSseConnectTransitGatewayAttachmentTags <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTags" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.Initializer"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#key | NetworkmanagerSseConnectTransitGatewayAttachment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/networkmanager_sse_connect_transit_gateway_attachment#value | NetworkmanagerSseConnectTransitGatewayAttachment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### NetworkmanagerSseConnectTransitGatewayAttachmentTagsList <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsList" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NetworkmanagerSseConnectTransitGatewayAttachmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>]

---


### NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference <a name="NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import networkmanager_sse_connect_transit_gateway_attachment

networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NetworkmanagerSseConnectTransitGatewayAttachmentTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.networkmanagerSseConnectTransitGatewayAttachment.NetworkmanagerSseConnectTransitGatewayAttachmentTags">NetworkmanagerSseConnectTransitGatewayAttachmentTags</a>

---



