# `cloudextensionsProfileEntry` Submodule <a name="`cloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.cloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudextensionsProfileEntry <a name="CloudextensionsProfileEntry" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntry(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  extension_id: str,
  profile_id: str,
  approve: typing.List[str] = None,
  description: str = None,
  execution_role: str = None,
  interfaces: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces] = None,
  name: str = None,
  settings: str = None,
  tags: IResolvable | typing.List[CloudextensionsProfileEntryTags] = None,
  version_policy: CloudextensionsProfileEntryVersionPolicy = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.extensionId">extension_id</a></code> | <code>str</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.profileId">profile_id</a></code> | <code>str</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.approve">approve</a></code> | <code>typing.List[str]</code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.description">description</a></code> | <code>str</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.executionRole">execution_role</a></code> | <code>str</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.interfaces">interfaces</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]</code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.settings">settings</a></code> | <code>str</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]</code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.versionPolicy">version_policy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `extension_id`<sup>Required</sup> <a name="extension_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.extensionId"></a>

- *Type:* str

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `profile_id`<sup>Required</sup> <a name="profile_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.profileId"></a>

- *Type:* str

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `approve`<sup>Optional</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.approve"></a>

- *Type:* typing.List[str]

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.description"></a>

- *Type:* str

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `execution_role`<sup>Optional</sup> <a name="execution_role" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.executionRole"></a>

- *Type:* str

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `interfaces`<sup>Optional</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.interfaces"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.name"></a>

- *Type:* str

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.settings"></a>

- *Type:* str

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `version_policy`<sup>Optional</sup> <a name="version_policy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.versionPolicy"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces">put_interfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy">put_version_policy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove">reset_approve</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole">reset_execution_role</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces">reset_interfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings">reset_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy">reset_version_policy</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_interfaces` <a name="put_interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces"></a>

```python
def put_interfaces(
  value: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[CloudextensionsProfileEntryTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]

---

##### `put_version_policy` <a name="put_version_policy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy"></a>

```python
def put_version_policy(
  update_strategy: str = None,
  version_selector: str = None
) -> None
```

###### `update_strategy`<sup>Optional</sup> <a name="update_strategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy.parameter.updateStrategy"></a>

- *Type:* str

The update strategy to use when a new extension version is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy | CloudextensionsProfileEntry#update_strategy}

---

###### `version_selector`<sup>Optional</sup> <a name="version_selector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy.parameter.versionSelector"></a>

- *Type:* str

An optional version selector that constrains which extension versions are eligible.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector | CloudextensionsProfileEntry#version_selector}

---

##### `reset_approve` <a name="reset_approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove"></a>

```python
def reset_approve() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_execution_role` <a name="reset_execution_role" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole"></a>

```python
def reset_execution_role() -> None
```

##### `reset_interfaces` <a name="reset_interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces"></a>

```python
def reset_interfaces() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_settings` <a name="reset_settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings"></a>

```python
def reset_settings() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_version_policy` <a name="reset_version_policy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy"></a>

```python
def reset_version_policy() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntry.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntry.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntry.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntry.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the CloudextensionsProfileEntry to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing CloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved">approved</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings">effective_settings</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName">extension_display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited">inherited</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces">interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion">latest_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId">profile_entry_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName">profile_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion">resolved_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy">version_policy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput">approve_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput">execution_role_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput">extension_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput">interfaces_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput">profile_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput">settings_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput">version_policy_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve">approve</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole">execution_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId">extension_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId">profile_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings">settings</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `approved`<sup>Required</sup> <a name="approved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved"></a>

```python
approved: CloudextensionsProfileEntryApprovedMap
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `effective_settings`<sup>Required</sup> <a name="effective_settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings"></a>

```python
effective_settings: str
```

- *Type:* str

---

##### `extension_display_name`<sup>Required</sup> <a name="extension_display_name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName"></a>

```python
extension_display_name: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `inherited`<sup>Required</sup> <a name="inherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited"></a>

```python
inherited: CloudextensionsProfileEntryInheritedOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `interfaces`<sup>Required</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces"></a>

```python
interfaces: CloudextensionsProfileEntryInterfacesList
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a>

---

##### `latest_version`<sup>Required</sup> <a name="latest_version" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion"></a>

```python
latest_version: str
```

- *Type:* str

---

##### `profile_entry_id`<sup>Required</sup> <a name="profile_entry_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId"></a>

```python
profile_entry_id: str
```

- *Type:* str

---

##### `profile_name`<sup>Required</sup> <a name="profile_name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName"></a>

```python
profile_name: str
```

- *Type:* str

---

##### `resolved_version`<sup>Required</sup> <a name="resolved_version" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion"></a>

```python
resolved_version: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags"></a>

```python
tags: CloudextensionsProfileEntryTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a>

---

##### `version_policy`<sup>Required</sup> <a name="version_policy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy"></a>

```python
version_policy: CloudextensionsProfileEntryVersionPolicyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `approve_input`<sup>Optional</sup> <a name="approve_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput"></a>

```python
approve_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `execution_role_input`<sup>Optional</sup> <a name="execution_role_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput"></a>

```python
execution_role_input: str
```

- *Type:* str

---

##### `extension_id_input`<sup>Optional</sup> <a name="extension_id_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput"></a>

```python
extension_id_input: str
```

- *Type:* str

---

##### `interfaces_input`<sup>Optional</sup> <a name="interfaces_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput"></a>

```python
interfaces_input: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `profile_id_input`<sup>Optional</sup> <a name="profile_id_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput"></a>

```python
profile_id_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput"></a>

```python
settings_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[CloudextensionsProfileEntryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]

---

##### `version_policy_input`<sup>Optional</sup> <a name="version_policy_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput"></a>

```python
version_policy_input: IResolvable | CloudextensionsProfileEntryVersionPolicy
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `approve`<sup>Required</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve"></a>

```python
approve: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `execution_role`<sup>Required</sup> <a name="execution_role" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole"></a>

```python
execution_role: str
```

- *Type:* str

---

##### `extension_id`<sup>Required</sup> <a name="extension_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId"></a>

```python
extension_id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `profile_id`<sup>Required</sup> <a name="profile_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId"></a>

```python
profile_id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings"></a>

```python
settings: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsProfileEntryApproved <a name="CloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved()
```


### CloudextensionsProfileEntryApprovedAws <a name="CloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws()
```


### CloudextensionsProfileEntryApprovedExec <a name="CloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec()
```


### CloudextensionsProfileEntryApprovedFilesystem <a name="CloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem()
```


### CloudextensionsProfileEntryConfig <a name="CloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  extension_id: str,
  profile_id: str,
  approve: typing.List[str] = None,
  description: str = None,
  execution_role: str = None,
  interfaces: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces] = None,
  name: str = None,
  settings: str = None,
  tags: IResolvable | typing.List[CloudextensionsProfileEntryTags] = None,
  version_policy: CloudextensionsProfileEntryVersionPolicy = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId">extension_id</a></code> | <code>str</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId">profile_id</a></code> | <code>str</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve">approve</a></code> | <code>typing.List[str]</code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description">description</a></code> | <code>str</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole">execution_role</a></code> | <code>str</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces">interfaces</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]</code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name">name</a></code> | <code>str</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings">settings</a></code> | <code>str</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]</code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy">version_policy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `extension_id`<sup>Required</sup> <a name="extension_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId"></a>

```python
extension_id: str
```

- *Type:* str

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `profile_id`<sup>Required</sup> <a name="profile_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId"></a>

```python
profile_id: str
```

- *Type:* str

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `approve`<sup>Optional</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve"></a>

```python
approve: typing.List[str]
```

- *Type:* typing.List[str]

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description"></a>

```python
description: str
```

- *Type:* str

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `execution_role`<sup>Optional</sup> <a name="execution_role" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole"></a>

```python
execution_role: str
```

- *Type:* str

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `interfaces`<sup>Optional</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces"></a>

```python
interfaces: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings"></a>

```python
settings: str
```

- *Type:* str

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[CloudextensionsProfileEntryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `version_policy`<sup>Optional</sup> <a name="version_policy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy"></a>

```python
version_policy: CloudextensionsProfileEntryVersionPolicy
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

### CloudextensionsProfileEntryInherited <a name="CloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited()
```


### CloudextensionsProfileEntryInheritedInterfaceDefaults <a name="CloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults()
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp()
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication()
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey()
```


### CloudextensionsProfileEntryInterfaces <a name="CloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces(
  http: CloudextensionsProfileEntryInterfacesHttp = None,
  interface_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | Options for an HTTP interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId">interface_id</a></code> | <code>str</code> | The id of an interface the extension declares. |

---

##### `http`<sup>Optional</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http"></a>

```python
http: CloudextensionsProfileEntryInterfacesHttp
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

Options for an HTTP interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http | CloudextensionsProfileEntry#http}

---

##### `interface_id`<sup>Optional</sup> <a name="interface_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId"></a>

```python
interface_id: str
```

- *Type:* str

The id of an interface the extension declares.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id | CloudextensionsProfileEntry#interface_id}

---

### CloudextensionsProfileEntryInterfacesHttp <a name="CloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp(
  authentication: CloudextensionsProfileEntryInterfacesHttpAuthentication = None,
  base_path: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | How clients authenticate to the interface. When omitted, the interface uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath">base_path</a></code> | <code>str</code> | The base path the service serves the interface under, one path segment without a slash. |

---

##### `authentication`<sup>Optional</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication"></a>

```python
authentication: CloudextensionsProfileEntryInterfacesHttpAuthentication
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

How clients authenticate to the interface. When omitted, the interface uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication | CloudextensionsProfileEntry#authentication}

---

##### `base_path`<sup>Optional</sup> <a name="base_path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath"></a>

```python
base_path: str
```

- *Type:* str

The base path the service serves the interface under, one path segment without a slash.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path | CloudextensionsProfileEntry#base_path}

---

### CloudextensionsProfileEntryInterfacesHttpAuthentication <a name="CloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication(
  extension_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey = None,
  none: bool | IResolvable = None,
  runtime_credentials: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey">extension_key</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | Clients sign their requests with SigV4 using a key the service issues for the interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none">none</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether clients may interact with the extension interface without authenticating. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials">runtime_credentials</a></code> | <code>str</code> | Clients sign their requests with SigV4 using the AWS credentials the runtime holds. |

---

##### `extension_key`<sup>Optional</sup> <a name="extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey"></a>

```python
extension_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key | CloudextensionsProfileEntry#extension_key}

---

##### `none`<sup>Optional</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none"></a>

```python
none: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none | CloudextensionsProfileEntry#none}

---

##### `runtime_credentials`<sup>Optional</sup> <a name="runtime_credentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials"></a>

```python
runtime_credentials: str
```

- *Type:* str

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials | CloudextensionsProfileEntry#runtime_credentials}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey(
  access_key_id: str = None,
  secret_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId">access_key_id</a></code> | <code>str</code> | The service-generated access key id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey">secret_key</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | The secret key, supplied inline or by reference to a Secrets Manager secret. |

---

##### `access_key_id`<sup>Optional</sup> <a name="access_key_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

The service-generated access key id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id | CloudextensionsProfileEntry#access_key_id}

---

##### `secret_key`<sup>Optional</sup> <a name="secret_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey"></a>

```python
secret_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key | CloudextensionsProfileEntry#secret_key}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey(
  literal: str = None,
  reference: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal">literal</a></code> | <code>str</code> | The secret key value supplied inline. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference">reference</a></code> | <code>str</code> | The ARN of a Secrets Manager secret holding the secret key. |

---

##### `literal`<sup>Optional</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal"></a>

```python
literal: str
```

- *Type:* str

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal | CloudextensionsProfileEntry#literal}

---

##### `reference`<sup>Optional</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference"></a>

```python
reference: str
```

- *Type:* str

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference | CloudextensionsProfileEntry#reference}

---

### CloudextensionsProfileEntryTags <a name="CloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key">key</a></code> | <code>str</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value">value</a></code> | <code>str</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key | CloudextensionsProfileEntry#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value | CloudextensionsProfileEntry#value}

---

### CloudextensionsProfileEntryVersionPolicy <a name="CloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy(
  update_strategy: str = None,
  version_selector: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy">update_strategy</a></code> | <code>str</code> | The update strategy to use when a new extension version is available. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector">version_selector</a></code> | <code>str</code> | An optional version selector that constrains which extension versions are eligible. |

---

##### `update_strategy`<sup>Optional</sup> <a name="update_strategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy"></a>

```python
update_strategy: str
```

- *Type:* str

The update strategy to use when a new extension version is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy | CloudextensionsProfileEntry#update_strategy}

---

##### `version_selector`<sup>Optional</sup> <a name="version_selector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector"></a>

```python
version_selector: str
```

- *Type:* str

An optional version selector that constrains which extension versions are eligible.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector | CloudextensionsProfileEntry#version_selector}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsProfileEntryApprovedAwsOutputReference <a name="CloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services">services</a></code> | <code>cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `services`<sup>Required</sup> <a name="services" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```python
services: StringListMap
```

- *Type:* cdktn.StringListMap

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryApprovedAws
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a>

---


### CloudextensionsProfileEntryApprovedExecOutputReference <a name="CloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args">args</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command">command</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">timeout_in_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `args`<sup>Required</sup> <a name="args" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```python
args: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `command`<sup>Required</sup> <a name="command" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```python
command: str
```

- *Type:* str

---

##### `timeout_in_seconds`<sup>Required</sup> <a name="timeout_in_seconds" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```python
timeout_in_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryApprovedExec
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a>

---


### CloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="CloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">access_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">create_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">paths</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_mode`<sup>Required</sup> <a name="access_mode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```python
access_mode: str
```

- *Type:* str

---

##### `create_mode`<sup>Required</sup> <a name="create_mode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```python
create_mode: str
```

- *Type:* str

---

##### `directory`<sup>Required</sup> <a name="directory" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```python
directory: str
```

- *Type:* str

---

##### `paths`<sup>Required</sup> <a name="paths" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```python
paths: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryApprovedFilesystem
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a>

---


### CloudextensionsProfileEntryApprovedMap <a name="CloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get">get</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get"></a>

```python
def get(
  key: str
) -> CloudextensionsProfileEntryApprovedOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* str

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### CloudextensionsProfileEntryApprovedOutputReference <a name="CloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_key: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">complex_object_key</a></code> | <code>str</code> | the key of this item in the map. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_key`<sup>Required</sup> <a name="complex_object_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* str

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec">exec</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem">filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `aws`<sup>Required</sup> <a name="aws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```python
aws: CloudextensionsProfileEntryApprovedAwsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `exec`<sup>Required</sup> <a name="exec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```python
exec: CloudextensionsProfileEntryApprovedExecOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `filesystem`<sup>Required</sup> <a name="filesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```python
filesystem: CloudextensionsProfileEntryApprovedFilesystemOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryApproved
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">access_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_key_id`<sup>Required</sup> <a name="access_key_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extension_key</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtime_credentials</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `extension_key`<sup>Required</sup> <a name="extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```python
extension_key: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```python
none: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `runtime_credentials`<sup>Required</sup> <a name="runtime_credentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```python
runtime_credentials: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```python
authentication: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```python
http: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryInheritedInterfaceDefaults
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### CloudextensionsProfileEntryInheritedOutputReference <a name="CloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole">execution_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">interface_defaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `execution_role`<sup>Required</sup> <a name="execution_role" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```python
execution_role: str
```

- *Type:* str

---

##### `interface_defaults`<sup>Required</sup> <a name="interface_defaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```python
interface_defaults: CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```python
internal_value: CloudextensionsProfileEntryInherited
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey">put_secret_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId">reset_access_key_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey">reset_secret_key</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_secret_key` <a name="put_secret_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey"></a>

```python
def put_secret_key(
  literal: str = None,
  reference: str = None
) -> None
```

###### `literal`<sup>Optional</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.literal"></a>

- *Type:* str

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal | CloudextensionsProfileEntry#literal}

---

###### `reference`<sup>Optional</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.reference"></a>

- *Type:* str

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference | CloudextensionsProfileEntry#reference}

---

##### `reset_access_key_id` <a name="reset_access_key_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId"></a>

```python
def reset_access_key_id() -> None
```

##### `reset_secret_key` <a name="reset_secret_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey"></a>

```python
def reset_secret_key() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secret_key</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput">access_key_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput">secret_key_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">access_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `secret_key`<sup>Required</sup> <a name="secret_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```python
secret_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `access_key_id_input`<sup>Optional</sup> <a name="access_key_id_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput"></a>

```python
access_key_id_input: str
```

- *Type:* str

---

##### `secret_key_input`<sup>Optional</sup> <a name="secret_key_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput"></a>

```python
secret_key_input: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `access_key_id`<sup>Required</sup> <a name="access_key_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral">reset_literal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference">reset_reference</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_literal` <a name="reset_literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral"></a>

```python
def reset_literal() -> None
```

##### `reset_reference` <a name="reset_reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference"></a>

```python
def reset_reference() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput">literal_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput">reference_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `literal_input`<sup>Optional</sup> <a name="literal_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput"></a>

```python
literal_input: str
```

- *Type:* str

---

##### `reference_input`<sup>Optional</sup> <a name="reference_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput"></a>

```python
reference_input: str
```

- *Type:* str

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```python
literal: str
```

- *Type:* str

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```python
reference: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey">put_extension_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey">reset_extension_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone">reset_none</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials">reset_runtime_credentials</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_extension_key` <a name="put_extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey"></a>

```python
def put_extension_key(
  access_key_id: str = None,
  secret_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey = None
) -> None
```

###### `access_key_id`<sup>Optional</sup> <a name="access_key_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey.parameter.accessKeyId"></a>

- *Type:* str

The service-generated access key id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id | CloudextensionsProfileEntry#access_key_id}

---

###### `secret_key`<sup>Optional</sup> <a name="secret_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey.parameter.secretKey"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key | CloudextensionsProfileEntry#secret_key}

---

##### `reset_extension_key` <a name="reset_extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey"></a>

```python
def reset_extension_key() -> None
```

##### `reset_none` <a name="reset_none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone"></a>

```python
def reset_none() -> None
```

##### `reset_runtime_credentials` <a name="reset_runtime_credentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials"></a>

```python
def reset_runtime_credentials() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">extension_key</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput">extension_key_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput">none_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput">runtime_credentials_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">none</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">runtime_credentials</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `extension_key`<sup>Required</sup> <a name="extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```python
extension_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `extension_key_input`<sup>Optional</sup> <a name="extension_key_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput"></a>

```python
extension_key_input: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `none_input`<sup>Optional</sup> <a name="none_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput"></a>

```python
none_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `runtime_credentials_input`<sup>Optional</sup> <a name="runtime_credentials_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput"></a>

```python
runtime_credentials_input: str
```

- *Type:* str

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```python
none: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `runtime_credentials`<sup>Required</sup> <a name="runtime_credentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```python
runtime_credentials: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### CloudextensionsProfileEntryInterfacesHttpOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication">reset_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath">reset_base_path</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication"></a>

```python
def put_authentication(
  extension_key: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey = None,
  none: bool | IResolvable = None,
  runtime_credentials: str = None
) -> None
```

###### `extension_key`<sup>Optional</sup> <a name="extension_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.extensionKey"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key | CloudextensionsProfileEntry#extension_key}

---

###### `none`<sup>Optional</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.none"></a>

- *Type:* bool | cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none | CloudextensionsProfileEntry#none}

---

###### `runtime_credentials`<sup>Optional</sup> <a name="runtime_credentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.runtimeCredentials"></a>

- *Type:* str

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials | CloudextensionsProfileEntry#runtime_credentials}

---

##### `reset_authentication` <a name="reset_authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication"></a>

```python
def reset_authentication() -> None
```

##### `reset_base_path` <a name="reset_base_path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath"></a>

```python
def reset_base_path() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput">base_path_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">base_path</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```python
authentication: CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput"></a>

```python
authentication_input: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `base_path_input`<sup>Optional</sup> <a name="base_path_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput"></a>

```python
base_path_input: str
```

- *Type:* str

---

##### `base_path`<sup>Required</sup> <a name="base_path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```python
base_path: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryInterfacesHttp
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---


### CloudextensionsProfileEntryInterfacesList <a name="CloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CloudextensionsProfileEntryInterfacesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CloudextensionsProfileEntryInterfaces]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>]

---


### CloudextensionsProfileEntryInterfacesOutputReference <a name="CloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp">put_http</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp">reset_http</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId">reset_interface_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_http` <a name="put_http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp"></a>

```python
def put_http(
  authentication: CloudextensionsProfileEntryInterfacesHttpAuthentication = None,
  base_path: str = None
) -> None
```

###### `authentication`<sup>Optional</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

How clients authenticate to the interface. When omitted, the interface uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication | CloudextensionsProfileEntry#authentication}

---

###### `base_path`<sup>Optional</sup> <a name="base_path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp.parameter.basePath"></a>

- *Type:* str

The base path the service serves the interface under, one path segment without a slash.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path | CloudextensionsProfileEntry#base_path}

---

##### `reset_http` <a name="reset_http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp"></a>

```python
def reset_http() -> None
```

##### `reset_interface_id` <a name="reset_interface_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId"></a>

```python
def reset_interface_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput">http_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput">interface_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">interface_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```python
http: CloudextensionsProfileEntryInterfacesHttpOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `http_input`<sup>Optional</sup> <a name="http_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput"></a>

```python
http_input: IResolvable | CloudextensionsProfileEntryInterfacesHttp
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `interface_id_input`<sup>Optional</sup> <a name="interface_id_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput"></a>

```python
interface_id_input: str
```

- *Type:* str

---

##### `interface_id`<sup>Required</sup> <a name="interface_id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```python
interface_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryInterfaces
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>

---


### CloudextensionsProfileEntryTagsList <a name="CloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> CloudextensionsProfileEntryTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[CloudextensionsProfileEntryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>]

---


### CloudextensionsProfileEntryTagsOutputReference <a name="CloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>

---


### CloudextensionsProfileEntryVersionPolicyOutputReference <a name="CloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import cloudextensions_profile_entry

cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy">reset_update_strategy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector">reset_version_selector</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_update_strategy` <a name="reset_update_strategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy"></a>

```python
def reset_update_strategy() -> None
```

##### `reset_version_selector` <a name="reset_version_selector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector"></a>

```python
def reset_version_selector() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput">update_strategy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput">version_selector_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">update_strategy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">version_selector</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `update_strategy_input`<sup>Optional</sup> <a name="update_strategy_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput"></a>

```python
update_strategy_input: str
```

- *Type:* str

---

##### `version_selector_input`<sup>Optional</sup> <a name="version_selector_input" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput"></a>

```python
version_selector_input: str
```

- *Type:* str

---

##### `update_strategy`<sup>Required</sup> <a name="update_strategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```python
update_strategy: str
```

- *Type:* str

---

##### `version_selector`<sup>Required</sup> <a name="version_selector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```python
version_selector: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | CloudextensionsProfileEntryVersionPolicy
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---



