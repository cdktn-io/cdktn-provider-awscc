# `dataAwsccElasticloadbalancingproxyProxy` Submodule <a name="`dataAwsccElasticloadbalancingproxyProxy` Submodule" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccElasticloadbalancingproxyProxy <a name="DataAwsccElasticloadbalancingproxyProxy" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy#id DataAwsccElasticloadbalancingproxyProxy#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAwsccElasticloadbalancingproxyProxy to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAwsccElasticloadbalancingproxyProxy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccElasticloadbalancingproxyProxy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.attributes">attributes</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList">DataAwsccElasticloadbalancingproxyProxyAttributesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.availabilityZones">availability_zones</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList">DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationArchive">configuration_archive</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationFile">configuration_file</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationMetadata">configuration_metadata</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.customerKmsKeyArn">customer_kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dnsName">dns_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.ipAddressingConfiguration">ip_addressing_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.proxyVersion">proxy_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.securityGroups">security_groups</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.subnets">subnets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList">DataAwsccElasticloadbalancingproxyProxyTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.vpcId">vpc_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.id">id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `attributes`<sup>Required</sup> <a name="attributes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.attributes"></a>

```python
attributes: DataAwsccElasticloadbalancingproxyProxyAttributesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList">DataAwsccElasticloadbalancingproxyProxyAttributesList</a>

---

##### `availability_zones`<sup>Required</sup> <a name="availability_zones" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.availabilityZones"></a>

```python
availability_zones: DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList">DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList</a>

---

##### `configuration_archive`<sup>Required</sup> <a name="configuration_archive" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationArchive"></a>

```python
configuration_archive: DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a>

---

##### `configuration_file`<sup>Required</sup> <a name="configuration_file" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationFile"></a>

```python
configuration_file: DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference</a>

---

##### `configuration_metadata`<sup>Required</sup> <a name="configuration_metadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationMetadata"></a>

```python
configuration_metadata: DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `customer_kms_key_arn`<sup>Required</sup> <a name="customer_kms_key_arn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.customerKmsKeyArn"></a>

```python
customer_kms_key_arn: str
```

- *Type:* str

---

##### `dns_name`<sup>Required</sup> <a name="dns_name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dnsName"></a>

```python
dns_name: str
```

- *Type:* str

---

##### `ip_addressing_configuration`<sup>Required</sup> <a name="ip_addressing_configuration" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.ipAddressingConfiguration"></a>

```python
ip_addressing_configuration: DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `proxy_version`<sup>Required</sup> <a name="proxy_version" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.proxyVersion"></a>

```python
proxy_version: str
```

- *Type:* str

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

##### `security_groups`<sup>Required</sup> <a name="security_groups" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.securityGroups"></a>

```python
security_groups: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.subnets"></a>

```python
subnets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tags"></a>

```python
tags: DataAwsccElasticloadbalancingproxyProxyTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList">DataAwsccElasticloadbalancingproxyProxyTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `vpc_id`<sup>Required</sup> <a name="vpc_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.vpcId"></a>

```python
vpc_id: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.id"></a>

```python
id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccElasticloadbalancingproxyProxyAttributes <a name="DataAwsccElasticloadbalancingproxyProxyAttributes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes()
```


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZones <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZones" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones()
```


### DataAwsccElasticloadbalancingproxyProxyConfig <a name="DataAwsccElasticloadbalancingproxyProxyConfig" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig(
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.id">id</a></code> | <code>str</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy#id DataAwsccElasticloadbalancingproxyProxy#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccElasticloadbalancingproxyProxyConfigurationArchive <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationArchive" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive()
```


### DataAwsccElasticloadbalancingproxyProxyConfigurationFile <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationFile" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile()
```


### DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata()
```


### DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration <a name="DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration()
```


### DataAwsccElasticloadbalancingproxyProxyTags <a name="DataAwsccElasticloadbalancingproxyProxyTags" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags()
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccElasticloadbalancingproxyProxyAttributesList <a name="DataAwsccElasticloadbalancingproxyProxyAttributesList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes">DataAwsccElasticloadbalancingproxyProxyAttributes</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyAttributes
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes">DataAwsccElasticloadbalancingproxyProxyAttributes</a>

---


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId">subnet_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId">zone_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName">zone_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones">DataAwsccElasticloadbalancingproxyProxyAvailabilityZones</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `subnet_id`<sup>Required</sup> <a name="subnet_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId"></a>

```python
subnet_id: str
```

- *Type:* str

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

---

##### `zone_name`<sup>Required</sup> <a name="zone_name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName"></a>

```python
zone_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyAvailabilityZones
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones">DataAwsccElasticloadbalancingproxyProxyAvailabilityZones</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive">DataAwsccElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `configuration_bytes`<sup>Required</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyConfigurationArchive
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive">DataAwsccElasticloadbalancingproxyProxyConfigurationArchive</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes">configuration_bytes</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile">DataAwsccElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `configuration_bytes`<sup>Required</sup> <a name="configuration_bytes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes"></a>

```python
configuration_bytes: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyConfigurationFile
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile">DataAwsccElasticloadbalancingproxyProxyConfigurationFile</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash">config_archive_hash</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt">config_archive_last_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash">config_file_hash</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt">config_file_last_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `config_archive_hash`<sup>Required</sup> <a name="config_archive_hash" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash"></a>

```python
config_archive_hash: str
```

- *Type:* str

---

##### `config_archive_last_updated_at`<sup>Required</sup> <a name="config_archive_last_updated_at" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt"></a>

```python
config_archive_last_updated_at: str
```

- *Type:* str

---

##### `config_file_hash`<sup>Required</sup> <a name="config_file_hash" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash"></a>

```python
config_file_hash: str
```

- *Type:* str

---

##### `config_file_last_updated_at`<sup>Required</sup> <a name="config_file_last_updated_at" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt"></a>

```python
config_file_last_updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata</a>

---


### DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability">ipv4_addressability</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability">ipv6_addressability</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `ipv4_addressability`<sup>Required</sup> <a name="ipv4_addressability" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability"></a>

```python
ipv4_addressability: str
```

- *Type:* str

---

##### `ipv6_addressability`<sup>Required</sup> <a name="ipv6_addressability" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability"></a>

```python
ipv6_addressability: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---


### DataAwsccElasticloadbalancingproxyProxyTagsList <a name="DataAwsccElasticloadbalancingproxyProxyTagsList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAwsccElasticloadbalancingproxyProxyTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAwsccElasticloadbalancingproxyProxyTagsOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import data_awscc_elasticloadbalancingproxy_proxy

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags">DataAwsccElasticloadbalancingproxyProxyTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue"></a>

```python
internal_value: DataAwsccElasticloadbalancingproxyProxyTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags">DataAwsccElasticloadbalancingproxyProxyTags</a>

---



