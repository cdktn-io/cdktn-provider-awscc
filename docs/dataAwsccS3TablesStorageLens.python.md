# `dataAwsccS3TablesStorageLens` Submodule <a name="`dataAwsccS3TablesStorageLens` Submodule" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccS3TablesStorageLens <a name="DataAwsccS3TablesStorageLens" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/s3tables_storage_lens awscc_s3tables_storage_lens}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/s3tables_storage_lens#id DataAwsccS3TablesStorageLens#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccS3TablesStorageLens resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccS3TablesStorageLens resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccS3TablesStorageLens to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccS3TablesStorageLens that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccS3TablesStorageLens to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.advancedMetricsCategories">advanced_metrics_categories</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.awsOrg">aws_org</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference">DataAwsccS3TablesStorageLensAwsOrgOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.dataExport">data_export</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference">DataAwsccS3TablesStorageLensDataExportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference">DataAwsccS3TablesStorageLensExcludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference">DataAwsccS3TablesStorageLensIncludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.isEnabled">is_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.storageLensArn">storage_lens_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.storageLensConfigurationId">storage_lens_configuration_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList">DataAwsccS3TablesStorageLensTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `advanced_metrics_categories`<sup>Required</sup> <a name="advanced_metrics_categories" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.advancedMetricsCategories"></a>

```python
advanced_metrics_categories: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `aws_org`<sup>Required</sup> <a name="aws_org" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.awsOrg"></a>

```python
aws_org: DataAwsccS3TablesStorageLensAwsOrgOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference">DataAwsccS3TablesStorageLensAwsOrgOutputReference</a>

---

##### `data_export`<sup>Required</sup> <a name="data_export" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.dataExport"></a>

```python
data_export: DataAwsccS3TablesStorageLensDataExportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference">DataAwsccS3TablesStorageLensDataExportOutputReference</a>

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.exclude"></a>

```python
exclude: DataAwsccS3TablesStorageLensExcludeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference">DataAwsccS3TablesStorageLensExcludeOutputReference</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.include"></a>

```python
include: DataAwsccS3TablesStorageLensIncludeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference">DataAwsccS3TablesStorageLensIncludeOutputReference</a>

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.isEnabled"></a>

```python
is_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `storage_lens_arn`<sup>Required</sup> <a name="storage_lens_arn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.storageLensArn"></a>

```python
storage_lens_arn: str
```

- *Type:* str

---

##### `storage_lens_configuration_id`<sup>Required</sup> <a name="storage_lens_configuration_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.storageLensConfigurationId"></a>

```python
storage_lens_configuration_id: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.tags"></a>

```python
tags: DataAwsccS3TablesStorageLensTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList">DataAwsccS3TablesStorageLensTagsList</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLens.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccS3TablesStorageLensAwsOrg <a name="DataAwsccS3TablesStorageLensAwsOrg" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrg"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrg.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrg()
```


### DataAwsccS3TablesStorageLensConfig <a name="DataAwsccS3TablesStorageLensConfig" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/s3tables_storage_lens#id DataAwsccS3TablesStorageLens#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccS3TablesStorageLensDataExport <a name="DataAwsccS3TablesStorageLensDataExport" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExport.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExport()
```


### DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics <a name="DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics()
```


### DataAwsccS3TablesStorageLensDataExportS3BucketDestination <a name="DataAwsccS3TablesStorageLensDataExportS3BucketDestination" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestination.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestination()
```


### DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption <a name="DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption()
```


### DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination <a name="DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination()
```


### DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption <a name="DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption()
```


### DataAwsccS3TablesStorageLensExclude <a name="DataAwsccS3TablesStorageLensExclude" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExclude.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExclude()
```


### DataAwsccS3TablesStorageLensInclude <a name="DataAwsccS3TablesStorageLensInclude" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensInclude.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensInclude()
```


### DataAwsccS3TablesStorageLensTags <a name="DataAwsccS3TablesStorageLensTags" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTags()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccS3TablesStorageLensAwsOrgOutputReference <a name="DataAwsccS3TablesStorageLensAwsOrgOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrg">DataAwsccS3TablesStorageLensAwsOrg</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrgOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensAwsOrg
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensAwsOrg">DataAwsccS3TablesStorageLensAwsOrg</a>

---


### DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference <a name="DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled">is_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics">DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled"></a>

```python
is_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics">DataAwsccS3TablesStorageLensDataExportCloudwatchMetrics</a>

---


### DataAwsccS3TablesStorageLensDataExportOutputReference <a name="DataAwsccS3TablesStorageLensDataExportOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics">cloudwatch_metrics</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference">DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.s3BucketDestination">s3_bucket_destination</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination">storage_lens_table_destination</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExport">DataAwsccS3TablesStorageLensDataExport</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_metrics`<sup>Required</sup> <a name="cloudwatch_metrics" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics"></a>

```python
cloudwatch_metrics: DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference">DataAwsccS3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a>

---

##### `s3_bucket_destination`<sup>Required</sup> <a name="s3_bucket_destination" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.s3BucketDestination"></a>

```python
s3_bucket_destination: DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference</a>

---

##### `storage_lens_table_destination`<sup>Required</sup> <a name="storage_lens_table_destination" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination"></a>

```python
storage_lens_table_destination: DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExport
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExport">DataAwsccS3TablesStorageLensDataExport</a>

---


### DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference <a name="DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_arn`<sup>Required</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

---

##### `sse_algorithm`<sup>Required</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---


### DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference <a name="DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId">account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format">format</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion">output_schema_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix">prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestination">DataAwsccS3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `account_id`<sup>Required</sup> <a name="account_id" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId"></a>

```python
account_id: str
```

- *Type:* str

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption"></a>

```python
encryption: DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">DataAwsccS3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a>

---

##### `format`<sup>Required</sup> <a name="format" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format"></a>

```python
format: str
```

- *Type:* str

---

##### `output_schema_version`<sup>Required</sup> <a name="output_schema_version" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion"></a>

```python
output_schema_version: str
```

- *Type:* str

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix"></a>

```python
prefix: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExportS3BucketDestination
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportS3BucketDestination">DataAwsccS3TablesStorageLensDataExportS3BucketDestination</a>

---


### DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference <a name="DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_arn`<sup>Required</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

---

##### `sse_algorithm`<sup>Required</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---


### DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference <a name="DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled">is_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption"></a>

```python
encryption: DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a>

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled"></a>

```python
is_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination">DataAwsccS3TablesStorageLensDataExportStorageLensTableDestination</a>

---


### DataAwsccS3TablesStorageLensExcludeOutputReference <a name="DataAwsccS3TablesStorageLensExcludeOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.regions">regions</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExclude">DataAwsccS3TablesStorageLensExclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets`<sup>Required</sup> <a name="table_buckets" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExcludeOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensExclude
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensExclude">DataAwsccS3TablesStorageLensExclude</a>

---


### DataAwsccS3TablesStorageLensIncludeOutputReference <a name="DataAwsccS3TablesStorageLensIncludeOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.regions">regions</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensInclude">DataAwsccS3TablesStorageLensInclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets`<sup>Required</sup> <a name="table_buckets" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensIncludeOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensInclude
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensInclude">DataAwsccS3TablesStorageLensInclude</a>

---


### DataAwsccS3TablesStorageLensTagsList <a name="DataAwsccS3TablesStorageLensTagsList" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccS3TablesStorageLensTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccS3TablesStorageLensTagsOutputReference <a name="DataAwsccS3TablesStorageLensTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_s3_tables_storage_lens

dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTags">DataAwsccS3TablesStorageLensTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccS3TablesStorageLensTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccS3TablesStorageLens.DataAwsccS3TablesStorageLensTags">DataAwsccS3TablesStorageLensTags</a>

---



