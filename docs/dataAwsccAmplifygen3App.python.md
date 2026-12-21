# `dataAwsccAmplifygen3App` Submodule <a name="`dataAwsccAmplifygen3App` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3App <a name="DataAwsccAmplifygen3App" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3App(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#id DataAwsccAmplifygen3App#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3App resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccAmplifygen3App resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccAmplifygen3App to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccAmplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appArn">app_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appName">app_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference">DataAwsccAmplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.previewEnvironment">preview_environment</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.productionEnvironment">production_environment</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference">DataAwsccAmplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList">DataAwsccAmplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference">DataAwsccAmplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `app_arn`<sup>Required</sup> <a name="app_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appArn"></a>

```python
app_arn: str
```

- *Type:* str

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appName"></a>

```python
app_name: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.backend"></a>

```python
backend: DataAwsccAmplifygen3AppBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference">DataAwsccAmplifygen3AppBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `preview_environment`<sup>Required</sup> <a name="preview_environment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.previewEnvironment"></a>

```python
preview_environment: DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `production_environment`<sup>Required</sup> <a name="production_environment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.productionEnvironment"></a>

```python
production_environment: DataAwsccAmplifygen3AppProductionEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.sourceConfig"></a>

```python
source_config: DataAwsccAmplifygen3AppSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference">DataAwsccAmplifygen3AppSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tags"></a>

```python
tags: DataAwsccAmplifygen3AppTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList">DataAwsccAmplifygen3AppTagsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.web"></a>

```python
web: DataAwsccAmplifygen3AppWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference">DataAwsccAmplifygen3AppWebOutputReference</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3AppBackend <a name="DataAwsccAmplifygen3AppBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend()
```


### DataAwsccAmplifygen3AppConfig <a name="DataAwsccAmplifygen3AppConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#id DataAwsccAmplifygen3App#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3AppPreviewEnvironment <a name="DataAwsccAmplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackend <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWeb <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig()
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironment <a name="DataAwsccAmplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment()
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackend <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend()
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase()
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config()
```


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables()
```


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWeb <a name="DataAwsccAmplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig()
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig()
```


### DataAwsccAmplifygen3AppSourceConfig <a name="DataAwsccAmplifygen3AppSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig()
```


### DataAwsccAmplifygen3AppSourceConfigGitHubSource <a name="DataAwsccAmplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource()
```


### DataAwsccAmplifygen3AppSourceConfigGitLabSource <a name="DataAwsccAmplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource()
```


### DataAwsccAmplifygen3AppTags <a name="DataAwsccAmplifygen3AppTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags()
```


### DataAwsccAmplifygen3AppWeb <a name="DataAwsccAmplifygen3AppWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb()
```


### DataAwsccAmplifygen3AppWebBuildConfig <a name="DataAwsccAmplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3AppBackendOutputReference <a name="DataAwsccAmplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.migrationsDirectory">migrations_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend">DataAwsccAmplifygen3AppBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `migrations_directory`<sup>Required</sup> <a name="migrations_directory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```python
migrations_directory: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend">DataAwsccAmplifygen3AppBackend</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backup_retention_days`<sup>Required</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units`<sup>Required</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend">DataAwsccAmplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```python
auth: str
```

- *Type:* str

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```python
database: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `database_log_config`<sup>Required</sup> <a name="database_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```python
database_log_config: DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend">DataAwsccAmplifygen3AppPreviewEnvironmentBackend</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```python
comment: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_config`<sup>Required</sup> <a name="preset_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```python
preset_config: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```python
preset: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_network_connector_arn`<sup>Required</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

---

##### `compute_network_connector_arn`<sup>Required</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">waf_log_configs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment">DataAwsccAmplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```python
backend: DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

---

##### `environment_role_permission_mode`<sup>Required</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```python
environment_variables: DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `gradual_rollout_config`<sup>Required</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `network_config`<sup>Required</sup> <a name="network_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```python
network_config: DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```python
source_config: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `waf_log_configs`<sup>Required</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```python
waf_log_configs: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```python
web: DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment">DataAwsccAmplifygen3AppPreviewEnvironment</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branch_match_patterns`<sup>Required</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events`<sup>Required</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_source`<sup>Required</sup> <a name="git_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```python
git_source: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routing_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `routing_mode`<sup>Required</sup> <a name="routing_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb">DataAwsccAmplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_log_config`<sup>Required</sup> <a name="access_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```python
access_log_config: DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environment_alias_config`<sup>Required</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```python
environment_alias_config: DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skew_protection_config`<sup>Required</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```python
skew_protection_config: DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb">DataAwsccAmplifygen3AppPreviewEnvironmentWeb</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cookie_max_age_seconds`<sup>Required</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backup_retention_days`<sup>Required</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units`<sup>Required</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend">DataAwsccAmplifygen3AppProductionEnvironmentBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.auth"></a>

```python
auth: str
```

- *Type:* str

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.database"></a>

```python
database: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference</a>

---

##### `database_log_config`<sup>Required</sup> <a name="database_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```python
database_log_config: DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend">DataAwsccAmplifygen3AppProductionEnvironmentBackend</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```python
comment: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_config`<sup>Required</sup> <a name="preset_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```python
preset_config: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```python
preset: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_network_connector_arn`<sup>Required</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

---

##### `compute_network_connector_arn`<sup>Required</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.wafLogConfigs">waf_log_configs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment">DataAwsccAmplifygen3AppProductionEnvironment</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.backend"></a>

```python
backend: DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

---

##### `environment_role_permission_mode`<sup>Required</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentVariables"></a>

```python
environment_variables: DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList</a>

---

##### `gradual_rollout_config`<sup>Required</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `network_config`<sup>Required</sup> <a name="network_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.networkConfig"></a>

```python
network_config: DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.sourceConfig"></a>

```python
source_config: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference</a>

---

##### `waf_log_configs`<sup>Required</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.wafLogConfigs"></a>

```python
waf_log_configs: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.web"></a>

```python
web: DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment">DataAwsccAmplifygen3AppProductionEnvironment</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branch_match_patterns`<sup>Required</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events`<sup>Required</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_source`<sup>Required</sup> <a name="git_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```python
git_source: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routing_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `routing_mode`<sup>Required</sup> <a name="routing_mode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb">DataAwsccAmplifygen3AppProductionEnvironmentWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_log_config`<sup>Required</sup> <a name="access_log_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.accessLogConfig"></a>

```python
access_log_config: DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environment_alias_config`<sup>Required</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```python
environment_alias_config: DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skew_protection_config`<sup>Required</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```python
skew_protection_config: DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb">DataAwsccAmplifygen3AppProductionEnvironmentWeb</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cookie_max_age_seconds`<sup>Required</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

---


### DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">production_branch</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">repository_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource">DataAwsccAmplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `production_branch`<sup>Required</sup> <a name="production_branch" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

---

##### `repository_url`<sup>Required</sup> <a name="repository_url" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppSourceConfigGitHubSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource">DataAwsccAmplifygen3AppSourceConfigGitHubSource</a>

---


### DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">owner</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">production_branch</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">repository_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource">DataAwsccAmplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```python
owner: str
```

- *Type:* str

---

##### `production_branch`<sup>Required</sup> <a name="production_branch" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

---

##### `repository_url`<sup>Required</sup> <a name="repository_url" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppSourceConfigGitLabSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource">DataAwsccAmplifygen3AppSourceConfigGitLabSource</a>

---


### DataAwsccAmplifygen3AppSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitHubSource">git_hub_source</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitLabSource">git_lab_source</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig">DataAwsccAmplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_hub_source`<sup>Required</sup> <a name="git_hub_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```python
git_hub_source: DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `git_lab_source`<sup>Required</sup> <a name="git_lab_source" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```python
git_lab_source: DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig">DataAwsccAmplifygen3AppSourceConfig</a>

---


### DataAwsccAmplifygen3AppTagsList <a name="DataAwsccAmplifygen3AppTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccAmplifygen3AppTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccAmplifygen3AppTagsOutputReference <a name="DataAwsccAmplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags">DataAwsccAmplifygen3AppTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags">DataAwsccAmplifygen3AppTags</a>

---


### DataAwsccAmplifygen3AppWebBuildConfigOutputReference <a name="DataAwsccAmplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.buildCommand">build_command</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.installCommand">install_command</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">output_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">root_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig">DataAwsccAmplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_command`<sup>Required</sup> <a name="build_command" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```python
build_command: str
```

- *Type:* str

---

##### `install_command`<sup>Required</sup> <a name="install_command" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```python
install_command: str
```

- *Type:* str

---

##### `output_directory`<sup>Required</sup> <a name="output_directory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```python
output_directory: str
```

- *Type:* str

---

##### `root_directory`<sup>Required</sup> <a name="root_directory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```python
root_directory: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppWebBuildConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig">DataAwsccAmplifygen3AppWebBuildConfig</a>

---


### DataAwsccAmplifygen3AppWebOutputReference <a name="DataAwsccAmplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_amplifygen3_app

dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.buildConfig">build_config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference">DataAwsccAmplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb">DataAwsccAmplifygen3AppWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_config`<sup>Required</sup> <a name="build_config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.buildConfig"></a>

```python
build_config: DataAwsccAmplifygen3AppWebBuildConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference">DataAwsccAmplifygen3AppWebBuildConfigOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccAmplifygen3AppWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb">DataAwsccAmplifygen3AppWeb</a>

---



