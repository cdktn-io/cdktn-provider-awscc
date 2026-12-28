# `credentialbrokerCredentialProviderPool` Submodule <a name="`credentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CredentialbrokerCredentialProviderPool <a name="CredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  encryption_configuration: CredentialbrokerCredentialProviderPoolEncryptionConfiguration = None,
  identity_center_configuration: CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration = None,
  tags: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.identityCenterConfiguration">identity_center_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]</code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.name"></a>

- *Type:* str

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `encryption_configuration`<sup>Optional</sup> <a name="encryption_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.encryptionConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `identity_center_configuration`<sup>Optional</sup> <a name="identity_center_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.identityCenterConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration">put_encryption_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration">put_identity_center_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration">reset_encryption_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration">reset_identity_center_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_encryption_configuration` <a name="put_encryption_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration"></a>

```python
def put_encryption_configuration(
  customer_managed: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged = None,
  service_managed: str = None
) -> None
```

###### `customer_managed`<sup>Optional</sup> <a name="customer_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.customerManaged"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

###### `service_managed`<sup>Optional</sup> <a name="service_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.serviceManaged"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

##### `put_identity_center_configuration` <a name="put_identity_center_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration"></a>

```python
def put_identity_center_configuration(
  idc_instance_arn: str = None
) -> None
```

###### `idc_instance_arn`<sup>Optional</sup> <a name="idc_instance_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration.parameter.idcInstanceArn"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]

---

##### `reset_encryption_configuration` <a name="reset_encryption_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration"></a>

```python
def reset_encryption_configuration() -> None
```

##### `reset_identity_center_configuration` <a name="reset_identity_center_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration"></a>

```python
def reset_identity_center_configuration() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the CredentialbrokerCredentialProviderPool to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing CredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">credential_provider_pool_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">credential_provider_pool_identifier</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">identity_center_application_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">identity_center_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput">encryption_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput">identity_center_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `credential_provider_pool_arn`<sup>Required</sup> <a name="credential_provider_pool_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```python
credential_provider_pool_arn: str
```

- *Type:* str

---

##### `credential_provider_pool_identifier`<sup>Required</sup> <a name="credential_provider_pool_identifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```python
credential_provider_pool_identifier: str
```

- *Type:* str

---

##### `encryption_configuration`<sup>Required</sup> <a name="encryption_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```python
encryption_configuration: CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `identity_center_application_arn`<sup>Required</sup> <a name="identity_center_application_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```python
identity_center_application_arn: str
```

- *Type:* str

---

##### `identity_center_configuration`<sup>Required</sup> <a name="identity_center_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```python
identity_center_configuration: CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags"></a>

```python
tags: CredentialbrokerCredentialProviderPoolTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `encryption_configuration_input`<sup>Optional</sup> <a name="encryption_configuration_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput"></a>

```python
encryption_configuration_input: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `identity_center_configuration_input`<sup>Optional</sup> <a name="identity_center_configuration_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput"></a>

```python
identity_center_configuration_input: IResolvable | CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialProviderPoolConfig <a name="CredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  encryption_configuration: CredentialbrokerCredentialProviderPoolEncryptionConfiguration = None,
  identity_center_configuration: CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration = None,
  tags: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name">name</a></code> | <code>str</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration">identity_center_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]</code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `encryption_configuration`<sup>Optional</sup> <a name="encryption_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration"></a>

```python
encryption_configuration: CredentialbrokerCredentialProviderPoolEncryptionConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `identity_center_configuration`<sup>Optional</sup> <a name="identity_center_configuration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration"></a>

```python
identity_center_configuration: CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

### CredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="CredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration(
  customer_managed: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged = None,
  service_managed: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged">customer_managed</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed \| CredentialbrokerCredentialProviderPool#customer_managed}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged">service_managed</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed \| CredentialbrokerCredentialProviderPool#service_managed}. |

---

##### `customer_managed`<sup>Optional</sup> <a name="customer_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged"></a>

```python
customer_managed: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

##### `service_managed`<sup>Optional</sup> <a name="service_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged"></a>

```python
service_managed: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged(
  kms_key_identifier: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier">kms_key_identifier</a></code> | <code>str</code> | The ARN of the customer managed AWS KMS key. |

---

##### `kms_key_identifier`<sup>Optional</sup> <a name="kms_key_identifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier"></a>

```python
kms_key_identifier: str
```

- *Type:* str

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

### CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration(
  idc_instance_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn">idc_instance_arn</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn \| CredentialbrokerCredentialProviderPool#idc_instance_arn}. |

---

##### `idc_instance_arn`<sup>Optional</sup> <a name="idc_instance_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn"></a>

```python
idc_instance_arn: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

### CredentialbrokerCredentialProviderPoolTags <a name="CredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key | CredentialbrokerCredentialProviderPool#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value | CredentialbrokerCredentialProviderPool#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier">reset_kms_key_identifier</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_kms_key_identifier` <a name="reset_kms_key_identifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier"></a>

```python
def reset_kms_key_identifier() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput">kms_key_identifier_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">kms_key_identifier</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_identifier_input`<sup>Optional</sup> <a name="kms_key_identifier_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput"></a>

```python
kms_key_identifier_input: str
```

- *Type:* str

---

##### `kms_key_identifier`<sup>Required</sup> <a name="kms_key_identifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```python
kms_key_identifier: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged">put_customer_managed</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged">reset_customer_managed</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged">reset_service_managed</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_customer_managed` <a name="put_customer_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged"></a>

```python
def put_customer_managed(
  kms_key_identifier: str = None
) -> None
```

###### `kms_key_identifier`<sup>Optional</sup> <a name="kms_key_identifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged.parameter.kmsKeyIdentifier"></a>

- *Type:* str

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

##### `reset_customer_managed` <a name="reset_customer_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged"></a>

```python
def reset_customer_managed() -> None
```

##### `reset_service_managed` <a name="reset_service_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged"></a>

```python
def reset_service_managed() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">customer_managed</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput">customer_managed_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput">service_managed_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">service_managed</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `customer_managed`<sup>Required</sup> <a name="customer_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```python
customer_managed: CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `customer_managed_input`<sup>Optional</sup> <a name="customer_managed_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput"></a>

```python
customer_managed_input: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `service_managed_input`<sup>Optional</sup> <a name="service_managed_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput"></a>

```python
service_managed_input: str
```

- *Type:* str

---

##### `service_managed`<sup>Required</sup> <a name="service_managed" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```python
service_managed: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CredentialbrokerCredentialProviderPoolEncryptionConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn">reset_idc_instance_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_idc_instance_arn` <a name="reset_idc_instance_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn"></a>

```python
def reset_idc_instance_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput">idc_instance_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">idc_instance_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `idc_instance_arn_input`<sup>Optional</sup> <a name="idc_instance_arn_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput"></a>

```python
idc_instance_arn_input: str
```

- *Type:* str

---

##### `idc_instance_arn`<sup>Required</sup> <a name="idc_instance_arn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```python
idc_instance_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolTagsList <a name="CredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CredentialbrokerCredentialProviderPoolTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CredentialbrokerCredentialProviderPoolTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>]

---


### CredentialbrokerCredentialProviderPoolTagsOutputReference <a name="CredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import credentialbroker_credential_provider_pool

credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CredentialbrokerCredentialProviderPoolTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>

---



