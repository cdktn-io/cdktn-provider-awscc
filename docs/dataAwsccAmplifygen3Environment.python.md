# `dataAwsccAmplifygen3Environment` Submodule <a name="`dataAwsccAmplifygen3Environment` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3Environment <a name="DataAwsccAmplifygen3Environment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#id DataAwsccAmplifygen3Environment#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccAmplifygen3Environment to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccAmplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName">app_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs">waf_log_configs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName"></a>

```python
app_name: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend"></a>

```python
backend: DataAwsccAmplifygen3EnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

---

##### `environment_role_permission_mode`<sup>Required</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables"></a>

```python
environment_variables: DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `gradual_rollout_config`<sup>Required</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `network_config`<sup>Required</sup> <a name="network_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig"></a>

```python
network_config: DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig"></a>

```python
source_config: DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags"></a>

```python
tags: DataAwsccAmplifygen3EnvironmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `waf_log_configs`<sup>Required</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs"></a>

```python
waf_log_configs: DataAwsccAmplifygen3EnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web"></a>

```python
web: DataAwsccAmplifygen3EnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3EnvironmentBackend <a name="DataAwsccAmplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend()
```


### DataAwsccAmplifygen3EnvironmentBackendDatabase <a name="DataAwsccAmplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase()
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig()
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config()
```


### DataAwsccAmplifygen3EnvironmentConfig <a name="DataAwsccAmplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#id DataAwsccAmplifygen3Environment#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3EnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables()
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig()
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig()
```


### DataAwsccAmplifygen3EnvironmentNetworkConfig <a name="DataAwsccAmplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig()
```


### DataAwsccAmplifygen3EnvironmentSourceConfig <a name="DataAwsccAmplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig()
```


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource()
```


### DataAwsccAmplifygen3EnvironmentTags <a name="DataAwsccAmplifygen3EnvironmentTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags()
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs()
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config()
```


### DataAwsccAmplifygen3EnvironmentWeb <a name="DataAwsccAmplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb()
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig()
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config()
```


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig()
```


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backup_retention_days`<sup>Required</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units`<sup>Required</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3EnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```python
auth: str
```

- *Type:* str

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database"></a>

```python
database: DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `database_log_config`<sup>Required</sup> <a name="database_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```python
database_log_config: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a>

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```python
comment: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_config`<sup>Required</sup> <a name="preset_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```python
preset_config: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```python
preset: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_network_connector_arn`<sup>Required</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

---

##### `compute_network_connector_arn`<sup>Required</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branch_match_patterns`<sup>Required</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events`<sup>Required</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_source`<sup>Required</sup> <a name="git_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```python
git_source: DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3EnvironmentTagsList <a name="DataAwsccAmplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3EnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3EnvironmentTagsOutputReference <a name="DataAwsccAmplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWafLogConfigs
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routing_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `routing_mode`<sup>Required</sup> <a name="routing_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_log_config`<sup>Required</sup> <a name="access_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```python
access_log_config: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environment_alias_config`<sup>Required</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```python
environment_alias_config: DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skew_protection_config`<sup>Required</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```python
skew_protection_config: DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a>

---


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_environment

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cookie_max_age_seconds`<sup>Required</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a>

---



