# `dataAwsccCertificatemanagerAcmeExternalAccountBindings` Submodule <a name="`dataAwsccCertificatemanagerAcmeExternalAccountBindings` Submodule" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCertificatemanagerAcmeExternalAccountBindings <a name="DataAwsccCertificatemanagerAcmeExternalAccountBindings" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/certificatemanager_acme_external_account_bindings | awscc_certificatemanager_acme_external_account_bindings}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccCertificatemanagerAcmeExternalAccountBindings resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccCertificatemanagerAcmeExternalAccountBindings resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccCertificatemanagerAcmeExternalAccountBindings to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccCertificatemanagerAcmeExternalAccountBindings that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/certificatemanager_acme_external_account_bindings#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCertificatemanagerAcmeExternalAccountBindings to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.ids">ids</a></code> | <code>typing.List[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `ids`<sup>Required</sup> <a name="ids" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.ids"></a>

```python
ids: typing.List[str]
```

- *Type:* typing.List[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindings.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig <a name="DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_certificatemanager_acme_external_account_bindings

dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCertificatemanagerAcmeExternalAccountBindings.DataAwsccCertificatemanagerAcmeExternalAccountBindingsConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---



