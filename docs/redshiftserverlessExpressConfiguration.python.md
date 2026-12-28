# `redshiftserverlessExpressConfiguration` Submodule <a name="`redshiftserverlessExpressConfiguration` Submodule" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### RedshiftserverlessExpressConfiguration <a name="RedshiftserverlessExpressConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration | awscc_redshiftserverless_express_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  config_parameters: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters] = None,
  logging_configuration: RedshiftserverlessExpressConfigurationLoggingConfiguration = None,
  max_capacity: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.configParameters">config_parameters</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]</code> | An array of parameters to set for advanced control over a database. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.loggingConfiguration">logging_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.maxCapacity">max_capacity</a></code> | <code>typing.Union[int, float]</code> | The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `config_parameters`<sup>Optional</sup> <a name="config_parameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.configParameters"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]

An array of parameters to set for advanced control over a database.

The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters | RedshiftserverlessExpressConfiguration#config_parameters}

---

##### `logging_configuration`<sup>Optional</sup> <a name="logging_configuration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.loggingConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration | RedshiftserverlessExpressConfiguration#logging_configuration}

---

##### `max_capacity`<sup>Optional</sup> <a name="max_capacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.maxCapacity"></a>

- *Type:* typing.Union[int, float]

The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs).

To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity | RedshiftserverlessExpressConfiguration#max_capacity}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters">put_config_parameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration">put_logging_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters">reset_config_parameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration">reset_logging_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity">reset_max_capacity</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_config_parameters` <a name="put_config_parameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters"></a>

```python
def put_config_parameters(
  value: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]

---

##### `put_logging_configuration` <a name="put_logging_configuration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration"></a>

```python
def put_logging_configuration(
  log_destination_type: str = None,
  log_exports: typing.List[str] = None,
  s3_table_action: str = None,
  s3_table_granularity: str = None,
  s3_table_kms_key_id: str = None,
  s3_table_names: typing.List[str] = None
) -> None
```

###### `log_destination_type`<sup>Optional</sup> <a name="log_destination_type" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.logDestinationType"></a>

- *Type:* str

The destination type for log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_destination_type | RedshiftserverlessExpressConfiguration#log_destination_type}

---

###### `log_exports`<sup>Optional</sup> <a name="log_exports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.logExports"></a>

- *Type:* typing.List[str]

The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_exports | RedshiftserverlessExpressConfiguration#log_exports}

---

###### `s3_table_action`<sup>Optional</sup> <a name="s3_table_action" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.s3TableAction"></a>

- *Type:* str

Whether to enable or disable S3 Tables log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_action | RedshiftserverlessExpressConfiguration#s3_table_action}

---

###### `s3_table_granularity`<sup>Optional</sup> <a name="s3_table_granularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.s3TableGranularity"></a>

- *Type:* str

The scope for S3 Tables publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_granularity | RedshiftserverlessExpressConfiguration#s3_table_granularity}

---

###### `s3_table_kms_key_id`<sup>Optional</sup> <a name="s3_table_kms_key_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.s3TableKmsKeyId"></a>

- *Type:* str

The KMS key used to encrypt the published S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_kms_key_id | RedshiftserverlessExpressConfiguration#s3_table_kms_key_id}

---

###### `s3_table_names`<sup>Optional</sup> <a name="s3_table_names" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.s3TableNames"></a>

- *Type:* typing.List[str]

The system tables (or "all") to publish to S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_names | RedshiftserverlessExpressConfiguration#s3_table_names}

---

##### `reset_config_parameters` <a name="reset_config_parameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters"></a>

```python
def reset_config_parameters() -> None
```

##### `reset_logging_configuration` <a name="reset_logging_configuration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration"></a>

```python
def reset_logging_configuration() -> None
```

##### `reset_max_capacity` <a name="reset_max_capacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity"></a>

```python
def reset_max_capacity() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the RedshiftserverlessExpressConfiguration to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing RedshiftserverlessExpressConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the RedshiftserverlessExpressConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters">config_parameters</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName">db_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint">endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration">logging_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn">workgroup_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName">workgroup_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput">config_parameters_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput">logging_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput">max_capacity_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity">max_capacity</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `config_parameters`<sup>Required</sup> <a name="config_parameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters"></a>

```python
config_parameters: RedshiftserverlessExpressConfigurationConfigParametersList
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a>

---

##### `db_name`<sup>Required</sup> <a name="db_name" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName"></a>

```python
db_name: str
```

- *Type:* str

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint"></a>

```python
endpoint: RedshiftserverlessExpressConfigurationEndpointOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `logging_configuration`<sup>Required</sup> <a name="logging_configuration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration"></a>

```python
logging_configuration: RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a>

---

##### `workgroup_arn`<sup>Required</sup> <a name="workgroup_arn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn"></a>

```python
workgroup_arn: str
```

- *Type:* str

---

##### `workgroup_name`<sup>Required</sup> <a name="workgroup_name" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName"></a>

```python
workgroup_name: str
```

- *Type:* str

---

##### `config_parameters_input`<sup>Optional</sup> <a name="config_parameters_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput"></a>

```python
config_parameters_input: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]

---

##### `logging_configuration_input`<sup>Optional</sup> <a name="logging_configuration_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput"></a>

```python
logging_configuration_input: IResolvable | RedshiftserverlessExpressConfigurationLoggingConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---

##### `max_capacity_input`<sup>Optional</sup> <a name="max_capacity_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput"></a>

```python
max_capacity_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_capacity`<sup>Required</sup> <a name="max_capacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity"></a>

```python
max_capacity: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### RedshiftserverlessExpressConfigurationConfig <a name="RedshiftserverlessExpressConfigurationConfig" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  config_parameters: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters] = None,
  logging_configuration: RedshiftserverlessExpressConfigurationLoggingConfiguration = None,
  max_capacity: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters">config_parameters</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]</code> | An array of parameters to set for advanced control over a database. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration">logging_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity">max_capacity</a></code> | <code>typing.Union[int, float]</code> | The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `config_parameters`<sup>Optional</sup> <a name="config_parameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters"></a>

```python
config_parameters: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]

An array of parameters to set for advanced control over a database.

The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters | RedshiftserverlessExpressConfiguration#config_parameters}

---

##### `logging_configuration`<sup>Optional</sup> <a name="logging_configuration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration"></a>

```python
logging_configuration: RedshiftserverlessExpressConfigurationLoggingConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration | RedshiftserverlessExpressConfiguration#logging_configuration}

---

##### `max_capacity`<sup>Optional</sup> <a name="max_capacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity"></a>

```python
max_capacity: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs).

To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity | RedshiftserverlessExpressConfiguration#max_capacity}

---

### RedshiftserverlessExpressConfigurationConfigParameters <a name="RedshiftserverlessExpressConfigurationConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters(
  parameter_key: str = None,
  parameter_value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey">parameter_key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key \| RedshiftserverlessExpressConfiguration#parameter_key}. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue">parameter_value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value \| RedshiftserverlessExpressConfiguration#parameter_value}. |

---

##### `parameter_key`<sup>Optional</sup> <a name="parameter_key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey"></a>

```python
parameter_key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key | RedshiftserverlessExpressConfiguration#parameter_key}.

---

##### `parameter_value`<sup>Optional</sup> <a name="parameter_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue"></a>

```python
parameter_value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value | RedshiftserverlessExpressConfiguration#parameter_value}.

---

### RedshiftserverlessExpressConfigurationEndpoint <a name="RedshiftserverlessExpressConfigurationEndpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint()
```


### RedshiftserverlessExpressConfigurationLoggingConfiguration <a name="RedshiftserverlessExpressConfigurationLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration(
  log_destination_type: str = None,
  log_exports: typing.List[str] = None,
  s3_table_action: str = None,
  s3_table_granularity: str = None,
  s3_table_kms_key_id: str = None,
  s3_table_names: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType">log_destination_type</a></code> | <code>str</code> | The destination type for log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports">log_exports</a></code> | <code>typing.List[str]</code> | The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction">s3_table_action</a></code> | <code>str</code> | Whether to enable or disable S3 Tables log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity">s3_table_granularity</a></code> | <code>str</code> | The scope for S3 Tables publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId">s3_table_kms_key_id</a></code> | <code>str</code> | The KMS key used to encrypt the published S3 Tables. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames">s3_table_names</a></code> | <code>typing.List[str]</code> | The system tables (or "all") to publish to S3 Tables. |

---

##### `log_destination_type`<sup>Optional</sup> <a name="log_destination_type" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType"></a>

```python
log_destination_type: str
```

- *Type:* str

The destination type for log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_destination_type | RedshiftserverlessExpressConfiguration#log_destination_type}

---

##### `log_exports`<sup>Optional</sup> <a name="log_exports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports"></a>

```python
log_exports: typing.List[str]
```

- *Type:* typing.List[str]

The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_exports | RedshiftserverlessExpressConfiguration#log_exports}

---

##### `s3_table_action`<sup>Optional</sup> <a name="s3_table_action" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction"></a>

```python
s3_table_action: str
```

- *Type:* str

Whether to enable or disable S3 Tables log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_action | RedshiftserverlessExpressConfiguration#s3_table_action}

---

##### `s3_table_granularity`<sup>Optional</sup> <a name="s3_table_granularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity"></a>

```python
s3_table_granularity: str
```

- *Type:* str

The scope for S3 Tables publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_granularity | RedshiftserverlessExpressConfiguration#s3_table_granularity}

---

##### `s3_table_kms_key_id`<sup>Optional</sup> <a name="s3_table_kms_key_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId"></a>

```python
s3_table_kms_key_id: str
```

- *Type:* str

The KMS key used to encrypt the published S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_kms_key_id | RedshiftserverlessExpressConfiguration#s3_table_kms_key_id}

---

##### `s3_table_names`<sup>Optional</sup> <a name="s3_table_names" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames"></a>

```python
s3_table_names: typing.List[str]
```

- *Type:* typing.List[str]

The system tables (or "all") to publish to S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_names | RedshiftserverlessExpressConfiguration#s3_table_names}

---

### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus()
```


## Classes <a name="Classes" id="Classes"></a>

### RedshiftserverlessExpressConfigurationConfigParametersList <a name="RedshiftserverlessExpressConfigurationConfigParametersList" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> RedshiftserverlessExpressConfigurationConfigParametersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[RedshiftserverlessExpressConfigurationConfigParameters]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>]

---


### RedshiftserverlessExpressConfigurationConfigParametersOutputReference <a name="RedshiftserverlessExpressConfigurationConfigParametersOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey">reset_parameter_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue">reset_parameter_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_parameter_key` <a name="reset_parameter_key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey"></a>

```python
def reset_parameter_key() -> None
```

##### `reset_parameter_value` <a name="reset_parameter_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue"></a>

```python
def reset_parameter_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput">parameter_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput">parameter_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey">parameter_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue">parameter_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `parameter_key_input`<sup>Optional</sup> <a name="parameter_key_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput"></a>

```python
parameter_key_input: str
```

- *Type:* str

---

##### `parameter_value_input`<sup>Optional</sup> <a name="parameter_value_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput"></a>

```python
parameter_value_input: str
```

- *Type:* str

---

##### `parameter_key`<sup>Required</sup> <a name="parameter_key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey"></a>

```python
parameter_key: str
```

- *Type:* str

---

##### `parameter_value`<sup>Required</sup> <a name="parameter_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue"></a>

```python
parameter_value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | RedshiftserverlessExpressConfigurationConfigParameters
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>

---


### RedshiftserverlessExpressConfigurationEndpointOutputReference <a name="RedshiftserverlessExpressConfigurationEndpointOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address">address</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port">port</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `address`<sup>Required</sup> <a name="address" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address"></a>

```python
address: str
```

- *Type:* str

---

##### `port`<sup>Required</sup> <a name="port" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port"></a>

```python
port: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue"></a>

```python
internal_value: RedshiftserverlessExpressConfigurationEndpoint
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType">reset_log_destination_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports">reset_log_exports</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction">reset_s3_table_action</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity">reset_s3_table_granularity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId">reset_s3_table_kms_key_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames">reset_s3_table_names</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_log_destination_type` <a name="reset_log_destination_type" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType"></a>

```python
def reset_log_destination_type() -> None
```

##### `reset_log_exports` <a name="reset_log_exports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports"></a>

```python
def reset_log_exports() -> None
```

##### `reset_s3_table_action` <a name="reset_s3_table_action" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction"></a>

```python
def reset_s3_table_action() -> None
```

##### `reset_s3_table_granularity` <a name="reset_s3_table_granularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity"></a>

```python
def reset_s3_table_granularity() -> None
```

##### `reset_s3_table_kms_key_id` <a name="reset_s3_table_kms_key_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId"></a>

```python
def reset_s3_table_kms_key_id() -> None
```

##### `reset_s3_table_names` <a name="reset_s3_table_names" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames"></a>

```python
def reset_s3_table_names() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus">s3_table_publish_status</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput">log_destination_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput">log_exports_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput">s3_table_action_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput">s3_table_granularity_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput">s3_table_kms_key_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput">s3_table_names_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType">log_destination_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports">log_exports</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction">s3_table_action</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity">s3_table_granularity</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId">s3_table_kms_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames">s3_table_names</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `s3_table_publish_status`<sup>Required</sup> <a name="s3_table_publish_status" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus"></a>

```python
s3_table_publish_status: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a>

---

##### `log_destination_type_input`<sup>Optional</sup> <a name="log_destination_type_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput"></a>

```python
log_destination_type_input: str
```

- *Type:* str

---

##### `log_exports_input`<sup>Optional</sup> <a name="log_exports_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput"></a>

```python
log_exports_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `s3_table_action_input`<sup>Optional</sup> <a name="s3_table_action_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput"></a>

```python
s3_table_action_input: str
```

- *Type:* str

---

##### `s3_table_granularity_input`<sup>Optional</sup> <a name="s3_table_granularity_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput"></a>

```python
s3_table_granularity_input: str
```

- *Type:* str

---

##### `s3_table_kms_key_id_input`<sup>Optional</sup> <a name="s3_table_kms_key_id_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput"></a>

```python
s3_table_kms_key_id_input: str
```

- *Type:* str

---

##### `s3_table_names_input`<sup>Optional</sup> <a name="s3_table_names_input" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput"></a>

```python
s3_table_names_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `log_destination_type`<sup>Required</sup> <a name="log_destination_type" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType"></a>

```python
log_destination_type: str
```

- *Type:* str

---

##### `log_exports`<sup>Required</sup> <a name="log_exports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports"></a>

```python
log_exports: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `s3_table_action`<sup>Required</sup> <a name="s3_table_action" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction"></a>

```python
s3_table_action: str
```

- *Type:* str

---

##### `s3_table_granularity`<sup>Required</sup> <a name="s3_table_granularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity"></a>

```python
s3_table_granularity: str
```

- *Type:* str

---

##### `s3_table_kms_key_id`<sup>Required</sup> <a name="s3_table_kms_key_id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId"></a>

```python
s3_table_kms_key_id: str
```

- *Type:* str

---

##### `s3_table_names`<sup>Required</sup> <a name="s3_table_names" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames"></a>

```python
s3_table_names: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | RedshiftserverlessExpressConfigurationLoggingConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import redshiftserverless_express_configuration

redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll">enabled_all</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes">last_ingestion_times</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace">s3_table_namespace</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables">s3_tables</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_all`<sup>Required</sup> <a name="enabled_all" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll"></a>

```python
enabled_all: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `last_ingestion_times`<sup>Required</sup> <a name="last_ingestion_times" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes"></a>

```python
last_ingestion_times: StringMap
```

- *Type:* cdktn.StringMap

---

##### `s3_table_namespace`<sup>Required</sup> <a name="s3_table_namespace" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace"></a>

```python
s3_table_namespace: str
```

- *Type:* str

---

##### `s3_tables`<sup>Required</sup> <a name="s3_tables" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables"></a>

```python
s3_tables: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue"></a>

```python
internal_value: RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a>

---



