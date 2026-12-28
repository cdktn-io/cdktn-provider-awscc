# `dataAwsccCloudextensionsProfile` Submodule <a name="`dataAwsccCloudextensionsProfile` Submodule" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCloudextensionsProfile <a name="DataAwsccCloudextensionsProfile" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile | awscc_cloudextensions_profile}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#id | DataAwsccCloudextensionsProfile#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccCloudextensionsProfile to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccCloudextensionsProfile that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCloudextensionsProfile to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount">entry_count</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults">extension_defaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId">profile_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `entry_count`<sup>Required</sup> <a name="entry_count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount"></a>

```python
entry_count: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `extension_defaults`<sup>Required</sup> <a name="extension_defaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults"></a>

```python
extension_defaults: DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `profile_id`<sup>Required</sup> <a name="profile_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId"></a>

```python
profile_id: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags"></a>

```python
tags: DataAwsccCloudextensionsProfileTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCloudextensionsProfileConfig <a name="DataAwsccCloudextensionsProfileConfig" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#id | DataAwsccCloudextensionsProfile#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCloudextensionsProfileExtensionDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults()
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults()
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp()
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication()
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey()
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey()
```


### DataAwsccCloudextensionsProfileTags <a name="DataAwsccCloudextensionsProfileTags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">access_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secret_key</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_key_id`<sup>Required</sup> <a name="access_key_id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

---

##### `secret_key`<sup>Required</sup> <a name="secret_key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```python
secret_key: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```python
literal: str
```

- *Type:* str

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```python
reference: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extension_key</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtime_credentials</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `extension_key`<sup>Required</sup> <a name="extension_key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```python
extension_key: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```python
none: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `runtime_credentials`<sup>Required</sup> <a name="runtime_credentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```python
runtime_credentials: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```python
authentication: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http"></a>

```python
http: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole">execution_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults">interface_defaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `execution_role`<sup>Required</sup> <a name="execution_role" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole"></a>

```python
execution_role: str
```

- *Type:* str

---

##### `interface_defaults`<sup>Required</sup> <a name="interface_defaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults"></a>

```python
interface_defaults: DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileExtensionDefaults
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a>

---


### DataAwsccCloudextensionsProfileTagsList <a name="DataAwsccCloudextensionsProfileTagsList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccCloudextensionsProfileTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccCloudextensionsProfileTagsOutputReference <a name="DataAwsccCloudextensionsProfileTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_cloudextensions_profile

dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccCloudextensionsProfileTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a>

---



