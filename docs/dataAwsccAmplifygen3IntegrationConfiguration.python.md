# `dataAwsccAmplifygen3IntegrationConfiguration` Submodule <a name="`dataAwsccAmplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3IntegrationConfiguration <a name="DataAwsccAmplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  id: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#id | DataAwsccAmplifygen3IntegrationConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccAmplifygen3IntegrationConfiguration to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccAmplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn">integration_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName">integration_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId">integration_type_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration">resource_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```python
environment_variables: DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `integration_arn`<sup>Required</sup> <a name="integration_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn"></a>

```python
integration_arn: str
```

- *Type:* str

---

##### `integration_name`<sup>Required</sup> <a name="integration_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName"></a>

```python
integration_name: str
```

- *Type:* str

---

##### `integration_type_id`<sup>Required</sup> <a name="integration_type_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```python
integration_type_id: str
```

- *Type:* str

---

##### `resource_configuration`<sup>Required</sup> <a name="resource_configuration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```python
resource_configuration: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags"></a>

```python
tags: DataAwsccAmplifygen3IntegrationConfigurationTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3IntegrationConfigurationConfig <a name="DataAwsccAmplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#id | DataAwsccAmplifygen3IntegrationConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables()
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration()
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock()
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom()
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql()
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3()
```


### DataAwsccAmplifygen3IntegrationConfigurationTags <a name="DataAwsccAmplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">key_override</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `key_override`<sup>Required</sup> <a name="key_override" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```python
key_override: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">model_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">region_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `model_id`<sup>Required</sup> <a name="model_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```python
model_id: str
```

- *Type:* str

---

##### `region_name`<sup>Required</sup> <a name="region_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```python
region_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">resource_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_arn`<sup>Required</sup> <a name="resource_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```python
resource_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">cluster_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">database_user</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cluster_arn`<sup>Required</sup> <a name="cluster_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```python
cluster_arn: str
```

- *Type:* str

---

##### `database_user`<sup>Required</sup> <a name="database_user" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```python
database_user: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bedrock`<sup>Required</sup> <a name="bedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```python
bedrock: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```python
custom: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `dsql`<sup>Required</sup> <a name="dsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```python
dsql: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```python
s3: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsList <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_integration_configuration

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3IntegrationConfigurationTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a>

---



